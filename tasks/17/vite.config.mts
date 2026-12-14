import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "dist/vite",
  },
  base: "/vite/",
  css: {
    modules: {
      generateScopedName: "[path][name]_[hash:base64:5]",
    },
  },
});
