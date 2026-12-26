import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: "0.0.0.0", port: 5175, strictPort: true },
  preview: { host: "0.0.0.0", port: 6175, strictPort: true },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js"
  }
});
