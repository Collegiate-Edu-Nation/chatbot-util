// SPDX-FileCopyrightText: Collegiate Edu-Nation
// SPDX-License-Identifier: GPL-3.0-or-later

import { existsSync } from "node:fs";
import { defineConfig } from "cypress";

const macBrowsers = [
  // Ungoogled Chromium and Chromium use the same bundle name.
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];

export default defineConfig({
  defaultBrowser:
    process.env.CHATBOT_UTIL_CYPRESS_BROWSER ||
    (process.platform === "darwin" && macBrowsers.find(existsSync)) ||
    "chromium",
  e2e: {
    baseUrl: "http://127.0.0.1:5173",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
