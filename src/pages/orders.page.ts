import { expect, type Locator, type Page } from '@playwright/test';

export class OrdersPage {
    private readonly page: Page;
    private readonly rows: Locator;

    constructor(page: Page) {
        this.page = page;
        this.rows = page.locator('tbody tr');
    }

    order(orderId: string) {
        return this.rows.filter({ hasText: orderId });
    }

    async viewOrder(orderId: string): Promise<void> {
        await this.order(orderId).getByRole('button', { name: 'View', exact: true }).click();
    }

    async deleteOrder(orderId: string): Promise<void> {
        await this.order(orderId).getByRole('button', { name: 'Delete', exact: true }).click();
    }

    /** Test cleanup: removes the order unless the test already deleted it. */
    async deleteIfPresent(orderId: string): Promise<void> {
        await this.page.goto('#/dashboard/myorders');
        await this.page.waitForLoadState('networkidle');
        if (await this.order(orderId).count()) {
            await this.deleteOrder(orderId);
            await expect(this.order(orderId)).toHaveCount(0);
        }
    }
}
