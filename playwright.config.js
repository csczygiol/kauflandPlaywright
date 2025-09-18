const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    use: {
        headless: false, //show browser
        viewport: {width: 1280, height: 720},
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    testDir: './tests',
});