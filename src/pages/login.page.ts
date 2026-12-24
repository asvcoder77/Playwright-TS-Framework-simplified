import type { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;
    private readonly email: Locator;
    private readonly password: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.email = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.loginButton = page.locator('#login');
    }

    async goto(): Promise<void> {
        await this.page.goto('./');
    }

    async login(email: string, password: string): Promise<void> {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();
    }

    errorMessage(text: string) {
        return this.page.getByText(text, { exact: true });
    }
}
