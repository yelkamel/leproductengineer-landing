import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    // Les tests de règles demandent l'émulateur Firestore : npm run test:rules.
    exclude: ["src/**/*.rules.test.ts", "node_modules/**"],
  },
});
