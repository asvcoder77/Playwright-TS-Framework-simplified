import { test as setup, expect } from '@playwright/test';
import { env } from '../../config/env';
import { LoginPage } from '../../src/pages/login.page';

for (const [index, account] of env.accounts.entries()) {
    setup(`authenticate account ${index + 1}`, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(account.email, account.password);

        await expect(page).toHaveURL(/dashboard/);
        await page.context().storageState({ path: account.storageState });
    });
}
