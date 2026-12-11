#!/usr/bin/env node
// Coupled to src/app/globals.css design tokens: the hex pairs below are copies
// of token values (coral, coral-deep, coral-soft, teal, teal-deep, teal-soft,
// navy, navy-deep, canvas, muted, line, yellow). Retuning any token in
// globals.css must update the matching pair here, and vice versa.

const pairs = [
  ["#C93634", "#FFFFFF", 4.5],
  ["#C93634", "#F8F9FA", 4.5],
  ["#C93634", "#FFF1F1", 4.5],
  ["#007A8C", "#FFFFFF", 4.5],
  ["#007A8C", "#F8F9FA", 4.5],
  ["#007A8C", "#E6F6F8", 4.5],
  ["#667085", "#FFFFFF", 4.5],
  ["#667085", "#F8F9FA", 4.5],
  ["#667085", "#FFF1F1", 4.5],
  ["#101828", "#F8F9FA", 4.5],
  ["#101828", "#FE4A49", 4.5],
  ["#101828", "#FED766", 4.5],
  ["#FFFFFF", "#101828", 4.5],
  ["#FFFFFF", "#0A0F1A", 4.5],
  ["#FFFFFF", "#C93634", 4.5],
  ["#B7BABF", "#101828", 4.5],
  ["#C3C5C9", "#101828", 4.5],
  ["#85878D", "#0A0F1A", 4.5],
  ["#FE4A49", "#F8F9FA", 3],
  ["#FE4A49", "#101828", 3],
];

function parseHex(hex) {
  const normalized = hex.replace("#", "");
  return [
    parseInt(normalized.slice(0, 2), 16),
    parseInt(normalized.slice(2, 4), 16),
    parseInt(normalized.slice(4, 6), 16),
  ];
}

function linearize(channel) {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex) {
  const [r, g, b] = parseHex(hex).map(linearize);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

let failures = 0;

for (const [fg, bg, minimum] of pairs) {
  const ratio = contrastRatio(fg, bg);
  const pass = ratio >= minimum;
  if (!pass) failures += 1;
  console.log(
    `${pass ? "PASS" : "FAIL"} ${fg} on ${bg}: ${ratio.toFixed(2)}:1 (minimum ${minimum}:1)`,
  );
}

if (failures > 0) {
  console.error(`${failures} contrast pair(s) below minimum.`);
  process.exitCode = 1;
} else {
  console.log(`All ${pairs.length} contrast pairs pass.`);
}
