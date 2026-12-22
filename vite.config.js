import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // Served from https://mannycnx.github.io/brainwave/
  base: "/brainwave/",
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    sourcemap: false,
  },
});
