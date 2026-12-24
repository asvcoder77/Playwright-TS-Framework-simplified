import { expect, type Locator, type Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;
    private readonly items: Locator;
    private readonly continueShoppingButton: Locator;
    private readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.items = page.locator('.items');
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    }

    product(name: string) {
        return this.items.filter({ hasText: name });
    }

    productTitle(name: string) {
        return this.page.locator('.cartSection h3').filter({ hasText: name });
    }

    async removeProduct(name: string): Promise<void> {
        await this.product(name).locator('button.btn-danger').click();
    }

    async clear(): Promise<void> {
        // count() does not auto-wait, so let the cart finish loading first.
        await this.page.waitForLoadState('networkidle');
        for (let count = await this.items.count(); count > 0; count--) {
            await this.items.last().locator('button.btn-danger').click();
            await expect(this.items).toHaveCount(count - 1);
        }
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    async checkout(): Promise<void> {
        await this.checkoutButton.click();
    }
}
