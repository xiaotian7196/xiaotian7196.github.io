import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        projects: resolve(__dirname, "projects.html"),
        anime: resolve(__dirname, "anime.html"),
        livery: resolve(__dirname, "livery.html"),
      },
    },
  },
});
