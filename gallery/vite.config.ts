import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

// Inline the kit's theme-boot.js first in <head>, the way an app loads it, so the theme is set before paint.
function themeBoot(): Plugin {
  const script = readFileSync(fileURLToPath(new URL("../src/theme/theme-boot.js", import.meta.url)), "utf8");
  return {
    name: "theme-boot",
    transformIndexHtml: () => [{ tag: "script", children: script, injectTo: "head-prepend" }],
  };
}

// The component gallery: every kit piece in both themes. npm run gallery (dev) or gallery:build (static, gallery/dist).
export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: "./",
  plugins: [themeBoot(), react(), tailwindcss()],
  build: { outDir: "dist", emptyOutDir: true },
});
