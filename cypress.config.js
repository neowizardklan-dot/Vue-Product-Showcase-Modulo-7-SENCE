const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8080',
    specPattern: 'src/tests/e2e/**/*.cy.{js,jsx,ts,tsx}',
    fixturesFolder: 'src/tests/e2e/fixtures',
    supportFile: false,
    video: false,
    screenshotOnRunFailure: true,
    viewportWidth: 1280,
    viewportHeight: 800,
  },
});
