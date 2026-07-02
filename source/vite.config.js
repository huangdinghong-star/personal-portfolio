import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "node:path";

export default defineConfig({
  root: path.resolve(__dirname),
  base: "./",
  plugins: [vue()],
  publicDir: path.resolve(__dirname, "../public"),
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4174,
    strictPort: true,
  },
  build: {
    outDir: path.resolve(__dirname, "../dist-source"),
    emptyOutDir: true,
  },
});
