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

// Poll an async getter until `accept(value)` is true or the deadline passes.
// Getter errors (e.g. a node briefly detached mid-transition) count as
// "not yet" and are retried rather than thrown.
async function pollFor(getValue, accept, timeoutMs = 3000, intervalMs = 150) {
  const deadline = Date.now() + timeoutMs;
  let last;
  for (;;) {
    try {
      last = await getValue();
    } catch {
      last = null;
    }
    if (accept(last)) return { ok: true, value: last };
    if (Date.now() >= deadline) return { ok: false, value: last };
    await sleep(intervalMs);
  }
}

async function dispatchEscape(cdp) {
  // Real CDP key events: synthetic in-page KeyboardEvents proved unreliable
  // for dismissing Base UI dialogs in earlier tasks.
  await cdp.send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
  });
  await cdp.send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Escape",
    code: "Escape",
    windowsVirtualKeyCode: 27,
  });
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
            checks: {},
            checksSummary: { total: 0, passed: 0, failed: [] },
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
        checks: {},
        checksSummary: { total: 0, passed: 0, failed: [] },
        screenshot: screenshotPath,
      };
      const failedChecks = [];
      const recordCheck = (name, pass, detail) => {
        const ok = Boolean(pass);
        result.checks[name] = { pass: ok, detail: String(detail ?? "") };
        if (!ok) failedChecks.push(name);
      };

      try {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width,
          height: 900,
          deviceScaleFactor: 1,
          mobile: width < 768,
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

        // (a) No horizontal overflow + required ids present.
        const dimensions = await evaluate(
          cdp,
          "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })",
        );
        result.scrollWidth = dimensions.scrollWidth;
        result.innerWidth = dimensions.innerWidth;
        recordCheck(
          "no-horizontal-overflow",
          dimensions.scrollWidth <= dimensions.innerWidth,
          `scrollWidth ${dimensions.scrollWidth} vs innerWidth ${dimensions.innerWidth}`,
        );

        result.missingIds = await evaluate(
          cdp,
          `${JSON.stringify(REQUIRED_IDS)}.filter((id) => !document.getElementById(id))`,
        );
        recordCheck(
          "ids-present",
          result.missingIds.length === 0,
          result.missingIds.length > 0
            ? `missing: ${result.missingIds.join(", ")}`
            : `all present: ${REQUIRED_IDS.join(", ")}`,
        );

        // (b) Seven primary nav links render.
        const navCount = await evaluate(
          cdp,
          `document.querySelectorAll('nav[aria-label="Primary"] a[href^="#"]').length`,
        );
        recordCheck(
          "primary-nav-7-links",
          navCount === 7,
          `primary nav anchor count = ${navCount} (expected 7)`,
        );

        // (b) Hero photo loaded.
        const photoPoll = await pollFor(
          () =>
            evaluate(
              cdp,
              `(() => {
                 const img = document.querySelector("#top img");
                 if (!img) return null;
                 return { naturalWidth: img.naturalWidth, complete: img.complete, src: img.currentSrc || img.src };
               })()`,
            ),
          (v) => Boolean(v && v.naturalWidth > 0),
          5000,
        );
        recordCheck(
          "hero-photo-loaded",
          photoPoll.ok,
          photoPoll.value
            ? `naturalWidth=${photoPoll.value.naturalWidth} complete=${photoPoll.value.complete}`
            : "no hero img found in #top",
        );

        // (b) Hero CTAs to #work and #contact exist.
        const heroCtas = await evaluate(
          cdp,
          `(() => {
             const hrefs = [...document.querySelectorAll("#top a")].map((a) => a.getAttribute("href"));
             return { work: hrefs.includes("#work"), contact: hrefs.includes("#contact") };
           })()`,
        );
        recordCheck(
          "hero-ctas-work-contact",
          Boolean(heroCtas?.work && heroCtas?.contact),
          `href #work present=${heroCtas?.work}, #contact present=${heroCtas?.contact}`,
        );

        // (c) Hero heading visible and settled. With --reduced it must be
        // visible with no offset; without reduced motion its entrance
        // transform must settle to (near) identity.
        const headingPoll = await pollFor(
          () =>
            evaluate(
              cdp,
              `(() => {
                 const h = document.getElementById("hero-heading");
                 if (!h) return null;
                 const cs = getComputedStyle(h);
                 let ty = 0;
                 const m = cs.transform.match(/matrix3d\\(([^)]+)\\)/) || cs.transform.match(/matrix\\(([^)]+)\\)/);
                 if (m) {
                   const parts = m[1].split(",").map((v) => parseFloat(v));
                   ty = m[0].startsWith("matrix3d") ? parts[13] : parts[5];
                 }
                 return { opacity: parseFloat(cs.opacity), translateY: ty, transform: cs.transform, display: cs.display, visibility: cs.visibility };
               })()`,
            ),
          (v) =>
            Boolean(
              v &&
                v.opacity >= 0.99 &&
                Math.abs(v.translateY ?? 99) <= 1 &&
                v.display !== "none" &&
                v.visibility !== "hidden",
            ),
          4000,
        );
        recordCheck(
          "hero-heading-visible-settled",
          headingPoll.ok,
          headingPoll.value
            ? `reduced=${options.reduced} opacity=${headingPoll.value.opacity} translateY=${headingPoll.value.translateY} transform=${headingPoll.value.transform}`
            : "hero heading not found",
        );

        // (d) At 375px, long placeholder copy must not overflow its block.
        if (width === 375) {
          const offenders = await evaluate(
            cdp,
            `(() => {
               const out = [];
               for (const el of document.querySelectorAll("p, h1, h2, h3, h4, li")) {
                 if (el.scrollWidth > el.clientWidth + 1) {
                   out.push(
                     el.tagName.toLowerCase() +
                       " scrollWidth=" + el.scrollWidth +
                       " clientWidth=" + el.clientWidth +
                       ' "' + (el.textContent || "").trim().slice(0, 60) + '"',
                   );
                   if (out.length >= 10) break;
                 }
               }
               return out;
             })()`,
          );
          recordCheck(
            "block-overflow-375",
            Array.isArray(offenders) && offenders.length === 0,
            Array.isArray(offenders) && offenders.length > 0
              ? offenders.join(" | ")
              : "no p/h1-h4/li block with scrollWidth > clientWidth + 1 at 375px",
          );
        }

        // (e) At desktop widths, clicking a primary-nav anchor must land the
        // target at or below the sticky header (scroll-padding offset).
        if (width >= 1024) {
          const anchorResults = [];
          let anchorsOk = true;
          for (const targetId of ["services", "contact"]) {
            await evaluate(cdp, "window.scrollTo(0, 0)");
            await sleep(250);
            const selector = `nav[aria-label="Primary"] a[href="#${targetId}"]`;
            const clicked = await evaluate(
              cdp,
              `(() => {
                 const a = document.querySelector(${JSON.stringify(selector)});
                 if (!a) return false;
                 a.click();
                 return true;
               })()`,
            );
            if (!clicked) {
              anchorsOk = false;
              anchorResults.push(`#${targetId}: nav link not found`);
              continue;
            }
            // Wait for the (possibly smooth) scroll to settle.
            let prevScrollY = null;
            let stablePolls = 0;
            const settleDeadline = Date.now() + 6000;
            let state = null;
            while (Date.now() < settleDeadline) {
              state = await evaluate(
                cdp,
                `(() => {
                   const t = document.getElementById(${JSON.stringify(targetId)});
                   const header = document.querySelector("header");
                   if (!t) return null;
                   return {
                     top: t.getBoundingClientRect().top,
                     scrollY: window.scrollY,
                     headerHeight: header ? header.getBoundingClientRect().height : 0,
                   };
                 })()`,
              );
              if (state && prevScrollY !== null && Math.abs(state.scrollY - prevScrollY) <= 1) {
                stablePolls += 1;
                if (stablePolls >= 2) break;
              } else {
                stablePolls = 0;
              }
              prevScrollY = state ? state.scrollY : null;
              await sleep(150);
            }
            const pass = Boolean(state && state.top >= state.headerHeight - 2);
            if (!pass) anchorsOk = false;
            anchorResults.push(
              state
                ? `#${targetId} top=${state.top.toFixed(1)} header=${state.headerHeight.toFixed(1)} (need top >= header-2)`
                : `#${targetId}: target not found`,
            );
          }
          recordCheck("sticky-anchor-offset-desktop", anchorsOk, anchorResults.join("; "));
        }

        // (f) At 375px, open the mobile Sheet from the menu button, then
        // Escape (real CDP key) must close it and return focus to the trigger.
        if (width === 375) {
          const dialogVisibleExpr = `(() => {
            const d = document.querySelector('[data-slot="sheet-content"], [role="dialog"]');
            if (!d) return false;
            const r = d.getBoundingClientRect();
            const cs = getComputedStyle(d);
            return r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden";
          })()`;
          await evaluate(cdp, "window.scrollTo(0, 0)");
          await sleep(200);
          const triggerClicked = await evaluate(
            cdp,
            `(() => {
               const b = document.querySelector('button[aria-label="Open menu"]');
               if (!b) return false;
               b.click();
               return true;
             })()`,
          );
          let opened = false;
          if (triggerClicked) {
            const openPoll = await pollFor(
              () => evaluate(cdp, dialogVisibleExpr),
              (v) => v === true,
              3000,
            );
            opened = openPoll.ok;
          }
          let closed = false;
          let focusReturned = false;
          if (opened) {
            await dispatchEscape(cdp);
            const closePoll = await pollFor(
              () => evaluate(cdp, dialogVisibleExpr),
              (v) => v !== true,
              3000,
            );
            closed = closePoll.ok;
            await sleep(300);
            focusReturned = Boolean(
              await evaluate(
                cdp,
                `(() => {
                   const b = document.querySelector('button[aria-label="Open menu"]');
                   return Boolean(b && document.activeElement === b);
                 })()`,
              ),
            );
          }
          recordCheck(
            "sheet-375-escape-focus-return",
            Boolean(triggerClicked && opened && closed && focusReturned),
            `triggerClicked=${triggerClicked} opened=${opened} escapeClosed=${closed} focusReturnedToTrigger=${focusReturned}`,
          );
        }

        // (g) Footer back-to-top: button exists, focusing it shows its
        // tooltip, and activating it scrolls back to the top.
        const backToTopExists = Boolean(
          await evaluate(
            cdp,
            `Boolean(document.querySelector('footer button[aria-label="Back to top"]'))`,
          ),
        );
        let tooltipShown = false;
        let tooltipDetail = "button missing";
        if (backToTopExists) {
          await evaluate(
            cdp,
            `(() => {
               const b = document.querySelector('footer button[aria-label="Back to top"]');
               b.scrollIntoView({ block: "center" });
               b.focus();
               return document.activeElement === b;
             })()`,
          );
          const tooltipVisible = () =>
            evaluate(
              cdp,
              `(() => {
                 const t = document.querySelector('[data-slot="tooltip-content"]');
                 if (!t) return null;
                 const r = t.getBoundingClientRect();
                 const cs = getComputedStyle(t);
                 return {
                   visible: r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden",
                   opacity: parseFloat(cs.opacity),
                   text: (t.textContent || "").trim(),
                 };
               })()`,
            );
          const tooltipAccept = (v) =>
            Boolean(v && v.visible && v.opacity > 0.5 && v.text.includes("Back to top"));
          let tooltipPoll = await pollFor(tooltipVisible, tooltipAccept, 2500);
          if (!tooltipPoll.ok) {
            // Fallback: hover the button with a real CDP mouse move.
            const centre = await evaluate(
              cdp,
              `(() => {
                 const b = document.querySelector('footer button[aria-label="Back to top"]');
                 if (!b) return null;
                 const r = b.getBoundingClientRect();
                 return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
               })()`,
            );
            if (centre) {
              await cdp.send("Input.dispatchMouseEvent", {
                type: "mouseMoved",
                x: centre.x,
                y: centre.y,
              });
              tooltipPoll = await pollFor(tooltipVisible, tooltipAccept, 2500);
            }
          }
          tooltipShown = tooltipPoll.ok;
          tooltipDetail = tooltipPoll.value
            ? `tooltip visible=${tooltipPoll.value.visible} opacity=${tooltipPoll.value.opacity} text="${tooltipPoll.value.text}"`
            : "tooltip content not found after focus/hover";
        }
        recordCheck(
          "back-to-top-button-and-tooltip",
          Boolean(backToTopExists && tooltipShown),
          `exists=${backToTopExists} ${tooltipDetail}`,
        );

        let scrolledToTop = false;
        let scrollDetail = "button missing, click skipped";
        if (backToTopExists) {
          // Jump deep into the page first so activation is tested from a
          // real scrolled position, not wherever focus-scrolling left us.
          await evaluate(
            cdp,
            `window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" })`,
          );
          await sleep(250);
          const beforeY = await evaluate(cdp, "window.scrollY");
          await evaluate(
            cdp,
            `document.querySelector('footer button[aria-label="Back to top"]').click()`,
          );
          const topPoll = await pollFor(
            () => evaluate(cdp, "window.scrollY"),
            (v) => typeof v === "number" && v <= 2,
            6000,
          );
          scrolledToTop = topPoll.ok;
          scrollDetail = `scrollY before=${beforeY} after=${topPoll.value}`;
        }
        recordCheck(
          "back-to-top-activation-scrolls-top",
          scrolledToTop,
          scrollDetail,
        );

        // Restore a clean top-of-page state for --assert and the screenshot.
        await evaluate(
          cdp,
          `(() => {
             if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
             window.scrollTo(0, 0);
             return true;
           })()`,
        );
        await sleep(300);

        if (options.assert) {
          const asserted = await evaluate(cdp, options.assert);
          result.assertPassed = Boolean(asserted);
          if (!asserted) {
            failedChecks.push("assert");
            result.assertError = `Assertion failed: ${options.assert}`;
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

      result.checksSummary = {
        total: Object.keys(result.checks).length,
        passed: Object.values(result.checks).filter((c) => c.pass).length,
        failed: [...failedChecks],
      };
      if (failedChecks.length > 0) {
        result.ok = false;
        const details = failedChecks
          .map((name) =>
            name === "assert"
              ? result.assertError
              : `${name}: ${result.checks[name]?.detail ?? "failed"}`,
          )
          .join("; ");
        result.error = result.error ? `${result.error}; ${details}` : details;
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
