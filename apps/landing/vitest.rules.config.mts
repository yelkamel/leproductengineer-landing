import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Lancé par `npm run test:rules`, dans `firebase emulators:exec` (émulateur Firestore local).
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "node",
    include: ["src/**/*.rules.test.ts"],
    testTimeout: 15_000,
  },
});
