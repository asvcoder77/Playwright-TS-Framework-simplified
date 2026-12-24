import { expect, type Locator, type Page } from '@playwright/test';

export class OrderConfirmationPage {
    private readonly page: Page;
    readonly successMessage: Locator;
    private readonly orderId: Locator;
    private readonly ordersHistoryLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.successMessage = page.getByText('Thankyou for the order.', { exact: true });
        this.orderId = page.locator('.em-spacer-1 .ng-star-inserted');
        this.ordersHistoryLink = page.getByText('Orders History Page', { exact: true });
    }

    /** Waits for the confirmation, then returns the new order ID. */
    async getOrderId(): Promise<string> {
        await expect(this.successMessage).toBeVisible();
        const text = await this.orderId.innerText();
        return text.replace(/\|/g, '').trim();
    }

    async openOrders(): Promise<void> {
        await this.ordersHistoryLink.click();
    }
}
