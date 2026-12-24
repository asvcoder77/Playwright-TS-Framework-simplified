import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

const isCI = !!process.env.CI;

export default defineConfig({
    testDir: './tests',
    timeout: 30_000,
    expect: { timeout: 5_000 },
    forbidOnly: isCI,
    retries: isCI ? 2 : 0,
    // One worker per test account: tests sharing an account would share a cart.
    workers: env.accounts.length,
    reporter: [
        ['list'],
        ['html', { open: 'never' }],
        ['allure-playwright', { resultsDir: 'allure-results' }],
    ],
    use: {
        baseURL: env.baseURL,
        headless: isCI,
        trace: 'retain-on-failure',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
    },
    projects: [
        { name: 'setup', testMatch: '**/*.setup.ts' },
        { name: 'api', testDir: './tests/api', use: { baseURL: env.apiBaseURL } },
        {
            name: 'chromium',
            testIgnore: '**/api/**',
            dependencies: ['setup'],
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});
