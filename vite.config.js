import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Important for Cloudflare Pages
  base: "/",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
