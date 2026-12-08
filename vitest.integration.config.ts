import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(new URL("./tests/support/server-only.ts", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.integration.test.ts"],
    globalSetup: ["./tests/support/integration-global-setup.ts"],
    setupFiles: ["./tests/support/integration-setup.ts"],
    reporters: ["default", "junit"],
    outputFile: { junit: "reports/integration.xml" },
  },
});
