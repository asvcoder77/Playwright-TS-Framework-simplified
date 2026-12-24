import { test, expect } from '../../src/fixtures/test';
import { product } from '../../src/data/shop';

test.beforeEach(async ({ emptyCart, page, dashboardPage, cartPage }) => {
    await dashboardPage.addProductToCart(product.name);
    await dashboardPage.openCart();

    await expect(page).toHaveURL(/\/dashboard\/cart$/);
    await expect(cartPage.product(product.name).first()).toBeVisible();
});

test('remove deletes the product from the cart', async ({ cartPage }) => {
    await cartPage.removeProduct(product.name);

    await expect(cartPage.product(product.name)).toHaveCount(0);
});

test('continue shopping returns to the dashboard', async ({ page, cartPage }) => {
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/\/dashboard\/dash$/);
});

test('checkout opens the order page', async ({ page, cartPage }) => {
    await cartPage.checkout();

    await expect(page).toHaveURL(/\/dashboard\/order\?/);
});
