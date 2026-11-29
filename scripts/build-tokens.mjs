// Writes tokens.json from src/styles/theme.css. Run after any token change: npm run tokens
import { readFileSync, writeFileSync } from "node:fs";
import { buildTokens, TOKENS_JSON } from "./tokens-lib.mjs";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
writeFileSync(TOKENS_JSON, JSON.stringify(buildTokens(version), null, 2) + "\n");
console.log(`tokens.json written for ${version}`);
