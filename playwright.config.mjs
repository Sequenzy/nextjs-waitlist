import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3271",
    url: "http://127.0.0.1:3271",
    env: {
      SEQUENZY_FORM_ID: process.env.TEST_DEMO ? "" : "form_test",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
  use: {
    baseURL: "http://127.0.0.1:3271",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
});
