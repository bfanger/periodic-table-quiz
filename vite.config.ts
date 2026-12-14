import { spawnSync } from "node:child_process";
import adapter from "@sveltejs/adapter-static";
import runesMode from "./src/runesMode.js";
import { existsSync } from "node:fs";
import { varlockVitePlugin } from "@varlock/vite-integration";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import devtoolsJson from "vite-plugin-devtools-json";
import { defineConfig } from "vite";

const commit = spawnSync("git rev-parse HEAD", {
  encoding: "utf-8",
  shell: true,
}).stdout.trim();

export default defineConfig({
  plugins: [
    varlockVitePlugin(),
    devtoolsJson(),
    sveltekit({
      preprocess: runesMode(),
      compilerOptions: { experimental: { async: true } },
      inspector: true,
      adapter: adapter(),
      version: { name: commit },
    }),
    tailwindcss(),
  ],
  dev: { sourcemap: { css: true } },
  server: existsSync("/.dockerenv")
    ? { host: true, watch: { usePolling: true, interval: 1000 } }
    : undefined,
});
