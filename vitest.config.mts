import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

const root = fileURLToPath(new URL(".", import.meta.url))

export default defineConfig({
  resolve: { alias: { "@": root } },
  test: {
    projects: [
      {
        extends: true,
        test: { name: "unit", include: ["tests/*.test.{ts,tsx}"] },
      },
      {
        // Llama a Gemini de verdad y gasta cuota: solo corre con `npm run test:bot`.
        extends: true,
        test: { name: "bot", include: ["tests/live/*.test.ts"], testTimeout: 150_000 },
      },
    ],
  },
})
