import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `base` disetel agar aset cocok saat di-host di GitHub Pages (subpath repo).
export default defineConfig({
  // GitHub Pages menyajikan situs di subfolder; workflow deploy mengisi BASE_PATH.
  base: process.env.BASE_PATH || "/",
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://127.0.0.1:8000",
    },
  },
});
