import { test, expect, loggedOut } from '../../src/fixtures/test';
import { readLoginCases } from '../../src/data/login-cases';
import { LoginPage } from '../../src/pages/login.page';

test.use({ storageState: loggedOut });

test('login outcomes from Excel data', async ({ browser }) => {
    for (const data of await readLoginCases()) {
        await test.step(data.caseId, async () => {
            // A fresh context per row, so one login cannot affect the next.
            const context = await browser.newContext();
            try {
                const page = await context.newPage();
                const loginPage = new LoginPage(page);
                await loginPage.goto();
                await loginPage.login(data.username, data.password);

                if (data.expectedOutcome === 'success') {
                    await expect.soft(page).toHaveURL(/dashboard\/dash$/);
                } else {
                    await expect.soft(loginPage.errorMessage(data.expectedMessage)).toBeVisible();
                    await expect.soft(page).toHaveURL(/auth\/login$/);
                }
            } finally {
                await context.close();
            }
        });
    }
});
