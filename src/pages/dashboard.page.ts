import { expect, type Locator, type Page } from '@playwright/test';

export class DashboardPage {
    private readonly page: Page;
    readonly productNames: Locator;
    readonly productDetailsTitle: Locator;
    readonly addedToCartToast: Locator;
    private readonly productCards: Locator;
    private readonly searchBox: Locator;
    private readonly cartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productNames = page.locator('.card-body b');
        this.productDetailsTitle = page.locator('h2');
        this.addedToCartToast = page.getByText('Product Added To Cart', { exact: true });
        this.productCards = page.locator('.card-body');
        this.searchBox = page.getByRole('textbox', { name: 'search', exact: true });
        this.cartButton = page.locator('button[routerlink="/dashboard/cart"]');
    }

    async goto(): Promise<void> {
        await this.page.goto('#/dashboard/dash');
    }

    async searchProduct(name: string): Promise<void> {
        await this.searchBox.fill(name);
        await this.searchBox.press('Enter');
    }

    async addProductToCart(name: string): Promise<void> {
        const card = await this.productCard(name);
        await card.getByRole('button', { name: 'Add To Cart' }).click();
        await expect(this.addedToCartToast).toBeVisible();
    }

    async viewProduct(name: string): Promise<void> {
        const card = await this.productCard(name);
        await card.getByRole('button', { name: 'View', exact: true }).click();
    }

    async openCart(): Promise<void> {
        await this.cartButton.click();
    }

    private async productCard(name: string) {
        const card = this.productCards.filter({ hasText: name });
        await expect(card.locator('b')).toHaveText(name);
        return card;
    }
}
