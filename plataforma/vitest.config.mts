import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // Los tests de base de datos (RLS) usan una BD real y van en serie.
    fileParallelism: false,
    setupFiles: ["tests/setup.ts"],
  },
});
