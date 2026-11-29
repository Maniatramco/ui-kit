// The kit's own rules, run in CI: npm run check
//  1. Colours are named only in src/styles/theme.css (and as fallback-free var() everywhere else).
//  2. No !important anywhere in src.
//  3. No product or company names: the kit stays neutral so any app can wear it.
//  4. tokens.json matches theme.css.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildTokens, TOKENS_JSON } from "./tokens-lib.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SRC = join(ROOT, "src");
const THEME = join(SRC, "styles", "theme.css");
const PRODUCT_WORDS = /\b(lapi|aegis|nexnura|burton|maktech)\b/i;
const COLOUR = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/;

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const problems = [];
for (const file of walk(SRC)) {
  const rel = relative(ROOT, file);
  const text = readFileSync(file, "utf8");
  text.split("\n").forEach((line, index) => {
    const where = `${rel}:${index + 1}`;
    const code = line.replace(/\/\*.*?\*\/|\/\/.*$/g, "");
    if (/!important/.test(code)) problems.push(`${where} uses !important`);
    if (file !== THEME && COLOUR.test(code)) problems.push(`${where} names a colour; use a token from theme.css`);
    if (PRODUCT_WORDS.test(line)) problems.push(`${where} names a product; keep the kit neutral`);
  });
}

const { version } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8"));
const expected = JSON.stringify(buildTokens(version), null, 2) + "\n";
let actual = "";
try {
  actual = readFileSync(TOKENS_JSON, "utf8");
} catch {}
if (actual !== expected) problems.push("tokens.json is out of date: run npm run tokens");

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s).`);
  process.exit(1);
}
console.log("Kit check passed.");
