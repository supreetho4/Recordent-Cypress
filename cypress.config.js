const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '2wo2of',
  reporter: "mochawesome",
  reporterOptions: {
    reportTitle: "Cypress Test",
    reportPageTitle: "Cypress Test Report",
    reportDir: "cypress/reports",
    overwrite: false,
    html: true,
    json: true
  },
  screenshotOnRunFailure: false,
  experimentalMemoryManagement: true,
  numTestsKeptInMemory: 0,
  e2e: {
    baseUrl: "https://dev.recordent.com",
    supportFile: "cypress/support/e2e.ts",
    setupNodeEvents(on, config) {
    },
    browser: 'chrome',
    chromiumArgs: ['--disable-dev-shm-usage', '--disable-gpu', '--js-flags="--max-old-space-size=4096"']
  },
  env: {
    apiBaseUrl: "https://www.api-dev.recordent.com"
  }
});