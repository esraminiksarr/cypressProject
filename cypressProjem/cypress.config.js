const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.pttavm.com",
    defaultCommandTimeout: 20000,
    pageLoadTimeout: 20000,
    retries: 1,
  },
});