import { defineConfig } from "vitest/config";

// Las pruebas viven en tests/ (fuera de app/, que es la raíz de Vite).
export default defineConfig({
  root: ".",
  test: {
    include: ["tests/**/*.test.js"],
    environment: "jsdom",
  },
});
