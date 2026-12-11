#!/usr/bin/env node
import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE_URL = process.env.VERIFY_BASE_URL || "http://localhost:3000";
const CDP_URL = "http://127.0.0.1:9333";
const REQUIRED_IDS = ["top", "about", "services", "work", "education", "tools", "contact"];
const DEFAULT_CHROME_PATH = String.raw`C:\Program Files\Google\Chrome\Application\chrome.exe`;

function parseArgs(argv) {
  const options = {
    assert: null,
    reduced: false,
    widths: [375, 768, 1440],
    out: ".screenshots",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--assert") {
      i += 1;
      options.assert = argv[i] ?? null;
    } else if (arg === "--reduced") {
      options.reduced = true;
    } else if (arg === "--widths") {
      i += 1;
      options.widths = (argv[i] ?? "")
        .split(",")
        .map((value) => Number.parseInt(value.trim(), 10))
        .filter((value) => Number.isFinite(value) && value > 0);
    } else if (arg === "--out") {
      i += 1;
      options.out = argv[i] ?? options.out;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  return options;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForServer() {
  const deadline = Date.now() + 10000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(BASE_URL, { signal: AbortSignal.timeout(2000) });
      if (response.ok) return true;
    } catch {
      // Server not reachable yet; keep polling until the deadline.
    }
    await sleep(250);
  }
  return false;
}

async function waitForCdpTarget() {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(`${CDP_URL}/json/list`, {
        signal: AbortSignal.timeout(2000),
      });
      if (response.ok) {
        const targets = await response.json();
        const page = targets.find(
          (target) => target.type === "page" && target.webSocketDebuggerUrl,
        );
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // Chrome's debugging endpoint is not up yet.
    }
    await sleep(250);
  }
  throw new Error(`Chrome DevTools endpoint did not become available at ${CDP_URL}`);
}

function connectCdp(webSocketUrl) {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(webSocketUrl);
    let nextId = 1;
    const pending = new Map();

    socket.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = nextId;
          nextId += 1;
          socket.send(JSON.stringify({ id, method, params }));
          return new Promise((resolveSend, rejectSend) => {
            pending.set(id, { resolve: resolveSend, reject: rejectSend });
          });
        },
        close() {
          socket.close();
        },
      });
    });

    socket.addEventListener("message", (event) => {
      let message;
      try {
        message = JSON.parse(event.data);
      } catch {
        return;
      }
      if (!message.id || !pending.has(message.id)) return;
      const { resolve: resolveSend, reject: rejectSend } = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) {
        rejectSend(new Error(message.error.message ?? JSON.stringify(message.error)));
      } else {
        resolveSend(message.result);
      }
    });

    socket.addEventListener("error", (event) => {
      reject(event.error ?? new Error("CDP WebSocket error"));
    });
  });
}

async function evaluate(cdp, expression) {
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (result.exceptionDetails) {
    const detail =
      result.exceptionDetails.exception?.description ??
      result.exceptionDetails.text ??
      "Runtime.evaluate failed";
    throw new Error(detail);
  }
  return result.result?.value;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const chromePath = process.env.CHROME_PATH || DEFAULT_CHROME_PATH;
  let chrome = null;
  let cdp = null;
  const userDataDir = path.join(os.tmpdir(), `verify-ui-chrome-${process.pid}`);
  let anyFailure = false;

  try {
    const serverOk = await waitForServer();
    if (!serverOk) {
      for (const width of options.widths) {
        anyFailure = true;
        console.log(
          JSON.stringify({
            width,
            ok: false,
            error: `No server reachable at ${BASE_URL}. Start it with: npm run start`,
          }),
        );
      }
      process.exitCode = 1;
      return;
    }

    rmSync(userDataDir, { recursive: true, force: true });
    chrome = spawn(
      chromePath,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        `--remote-debugging-port=9333`,
        `--user-data-dir=${userDataDir}`,
        "about:blank",
      ],
      { stdio: "ignore" },
    );
    chrome.on("error", (error) => {
      console.error(`Failed to launch Chrome at ${chromePath}: ${error.message}`);
    });

    const webSocketUrl = await waitForCdpTarget();
    cdp = await connectCdp(webSocketUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    mkdirSync(options.out, { recursive: true });

    for (const width of options.widths) {
      const screenshotPath = path.join(options.out, `page-${width}.png`);
      const result = {
        width,
        ok: true,
        reduced: options.reduced,
        scrollWidth: null,
        innerWidth: null,
        missingIds: [],
        screenshot: screenshotPath,
      };

      try {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width,
          height: 900,
          deviceScaleFactor: 1,
          mobile: false,
        });
        await cdp.send("Emulation.setEmulatedMedia", {
          features: [
            {
              name: "prefers-reduced-motion",
              value: options.reduced ? "reduce" : "no-preference",
            },
          ],
        });

        await cdp.send("Page.navigate", { url: `${BASE_URL}/` });

        const loadDeadline = Date.now() + 30000;
        let readyState = "";
        while (Date.now() < loadDeadline) {
          readyState = await evaluate(cdp, "document.readyState");
          if (readyState === "complete" || readyState === "interactive") break;
          await sleep(100);
        }
        if (readyState !== "complete" && readyState !== "interactive") {
          throw new Error(`Page did not finish loading (readyState=${readyState})`);
        }

        await evaluate(cdp, "document.fonts.ready.then(() => true)");

        // Scroll through the page in steps so scroll-triggered reveals fire.
        let scrollHeight = await evaluate(cdp, "document.documentElement.scrollHeight");
        let y = 0;
        while (y < scrollHeight) {
          await evaluate(cdp, `window.scrollTo(0, ${y})`);
          await sleep(120);
          scrollHeight = await evaluate(cdp, "document.documentElement.scrollHeight");
          y += 400;
        }
        await evaluate(cdp, "window.scrollTo(0, 0)");
        await sleep(300);

        const dimensions = await evaluate(
          cdp,
          "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })",
        );
        result.scrollWidth = dimensions.scrollWidth;
        result.innerWidth = dimensions.innerWidth;
        if (!(dimensions.scrollWidth <= dimensions.innerWidth)) {
          result.ok = false;
          result.error = `Horizontal overflow: scrollWidth ${dimensions.scrollWidth} > innerWidth ${dimensions.innerWidth}`;
        }

        result.missingIds = await evaluate(
          cdp,
          `${JSON.stringify(REQUIRED_IDS)}.filter((id) => !document.getElementById(id))`,
        );
        if (result.missingIds.length > 0) {
          result.ok = false;
          result.error = `Missing required ids: ${result.missingIds.join(", ")}`;
        }

        if (options.assert) {
          const asserted = await evaluate(cdp, options.assert);
          result.assertPassed = Boolean(asserted);
          if (!asserted) {
            result.ok = false;
            result.error = `Assertion failed: ${options.assert}`;
          }
        }

        const screenshot = await cdp.send("Page.captureScreenshot", {
          format: "png",
          captureBeyondViewport: true,
        });
        writeFileSync(screenshotPath, Buffer.from(screenshot.data, "base64"));
      } catch (error) {
        result.ok = false;
        if (options.assert && result.assertPassed === undefined) {
          result.assertPassed = false;
        }
        result.error = error instanceof Error ? error.message : String(error);
      }

      if (!result.ok) anyFailure = true;
      console.log(JSON.stringify(result));
    }
  } finally {
    if (cdp) {
      try {
        cdp.close();
      } catch {
        // Already closed.
      }
    }
    if (chrome) {
      try {
        chrome.kill("SIGKILL");
      } catch {
        // Process already exited.
      }
    }
    try {
      rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Chrome may still be releasing files; the temp dir is best-effort cleanup.
    }
  }

  if (anyFailure) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
