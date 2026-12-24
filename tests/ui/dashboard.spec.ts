import { test, expect } from '../../src/fixtures/test';
import { product } from '../../src/data/shop';

test.beforeEach(async ({ emptyCart }) => {});

test('search shows the matching product', async ({ dashboardPage }) => {
    await dashboardPage.searchProduct(product.name);

    await expect(dashboardPage.productNames).toHaveText([product.name]);
});

test('view opens the product details', async ({ page, dashboardPage }) => {
    await dashboardPage.viewProduct(product.name);

    await expect(page).toHaveURL(/\/dashboard\/product-details\//);
    await expect(dashboardPage.productDetailsTitle).toHaveText(product.name);
});

test('add to cart shows a confirmation', async ({ dashboardPage }) => {
    await dashboardPage.addProductToCart(product.name);

    await expect(dashboardPage.addedToCartToast).toBeVisible();
});

test('added product appears in the cart', async ({ page, dashboardPage, cartPage }) => {
    await dashboardPage.addProductToCart(product.name);
    await dashboardPage.openCart();

    await expect(page).toHaveURL(/\/dashboard\/cart$/);
    await expect(cartPage.productTitle(product.name)).toHaveText(product.name);
});
