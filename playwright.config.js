const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 30000,
    expect: {
        timeout: 5000
    },
    use: {
        baseURL: 'https://www.saucedemo.com',
        browserName: 'chromium',
        headless: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'only-on-failure'
    },
    // Parallel execution
    fullyParallel: true,
    workers: 4,
    // Retry failed tests
    retries: 2,
    // HTML report
    reporter: [
        ['list'],
        ['html',{open: 'never'}],
        ['json', {outputFile: 'playwright-report/results.json'}],
        ['json', {outputFile: 'playwright-report/results.xml'}]
    ]
});