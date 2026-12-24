import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
    private readonly page: Page;
    readonly productName: Locator;
    readonly productPrice: Locator;
    private readonly countryInput: Locator;
    private readonly countryOptions: Locator;
    private readonly placeOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productName = page.locator('.item__title');
        this.productPrice = page.locator('.item__price');
        this.countryInput = page.getByPlaceholder('Select Country');
        this.countryOptions = page.locator('.ta-results button');
        this.placeOrderButton = page.getByText('PLACE ORDER');
    }

    async placeOrder(country: string): Promise<void> {
        // The autocomplete only reacts to real key presses, so fill() is not enough.
        await this.countryInput.pressSequentially(country, { delay: 150 });
        await this.countryOptions.getByText(country, { exact: true }).click();
        await this.placeOrderButton.click();
    }
}
