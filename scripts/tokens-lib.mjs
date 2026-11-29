// Reads the themes out of src/styles/theme.css. Shared by build-tokens.mjs and the tests.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const THEME_CSS = fileURLToPath(new URL("../src/styles/theme.css", import.meta.url));
export const TOKENS_JSON = fileURLToPath(new URL("../tokens.json", import.meta.url));

function declarations(block) {
  const out = {};
  for (const match of block.matchAll(/--([a-z0-9-]+)\s*:\s*([^;]+);/g)) out[match[1]] = match[2].trim().replace(/\s+/g, " ");
  return out;
}

/** { light: {name: value}, dark: {name: value} }; dark lists only what it changes. */
export function readThemes(css = readFileSync(THEME_CSS, "utf8")) {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const light = stripped.match(/:root,\s*\[data-theme="light"\]\s*\{([\s\S]*?)\n\}/);
  const dark = stripped.match(/\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/);
  if (!light || !dark) throw new Error("theme.css: light or dark block not found");
  return { light: declarations(light[1]), dark: declarations(dark[1]) };
}

export function buildTokens(version) {
  const { light, dark } = readThemes();
  return {
    $schema: "Design tokens for @maniatramco/ui-kit. Generated from src/styles/theme.css by scripts/build-tokens.mjs; do not edit.",
    version,
    themes: { light, dark: { ...light, ...dark } },
  };
}
