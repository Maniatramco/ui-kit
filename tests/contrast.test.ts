import { describe, expect, it } from "vitest";
// @ts-expect-error plain JavaScript module
import { readThemes } from "../scripts/tokens-lib.mjs";

const themes = readThemes() as { light: Record<string, string>; dark: Record<string, string> };
const merged = { light: themes.light, dark: { ...themes.light, ...themes.dark } };

function luminance(hex: string): number {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

// Text pairs that must reach WCAG AA (4.5:1) in every theme.
const PAIRS: [string, string][] = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["text-strong", "card"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "muted"],
  ["text-faint", "card"],
  ["primary-foreground", "primary"],
  ["secondary-foreground", "secondary"],
  ["destructive-foreground", "destructive"],
  ["popover-foreground", "popover"],
  ["accent-foreground", "accent"],
  ["accent-soft-foreground", "accent-soft"],
  ["tone-emerald-fg", "tone-emerald-bg"],
  ["tone-amber-fg", "tone-amber-bg"],
  ["tone-red-fg", "tone-red-bg"],
  ["tone-blue-fg", "tone-blue-bg"],
  ["tone-violet-fg", "tone-violet-bg"],
  ["tone-cyan-fg", "tone-cyan-bg"],
  ["tone-neutral-fg", "tone-neutral-bg"],
];

describe.each(Object.entries(merged))("%s theme", (_name, tokens) => {
  it.each(PAIRS)("%s on %s reaches 4.5:1", (fg, bg) => {
    expect(tokens[fg], fg).toMatch(/^#[0-9a-f]{6}$/i);
    expect(tokens[bg], bg).toMatch(/^#[0-9a-f]{6}$/i);
    expect(contrast(tokens[fg]!, tokens[bg]!)).toBeGreaterThanOrEqual(4.5);
  });

  it("the primary colour stands out from the page (3:1 for controls)", () => {
    expect(contrast(tokens.primary!, tokens.background!)).toBeGreaterThanOrEqual(3);
  });
});

it("dark theme names every token the light theme has", () => {
  expect(Object.keys(merged.dark).sort()).toEqual(Object.keys(merged.light).sort());
});
