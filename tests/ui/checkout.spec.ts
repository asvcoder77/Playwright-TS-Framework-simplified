import { test, expect } from '../../src/fixtures/test';
import { country, product } from '../../src/data/shop';

test.beforeEach(async ({ emptyCart, page, dashboardPage, cartPage }) => {
    await dashboardPage.addProductToCart(product.name);
    await dashboardPage.openCart();
    await cartPage.checkout();

    await expect(page).toHaveURL(/\/dashboard\/order\?/);
});

test('checkout shows the product name and price', async ({ checkoutPage }) => {
    await expect(checkoutPage.productName).toHaveText(product.name);
    await expect(checkoutPage.productPrice).toHaveText(product.price);
});

test('order can be placed', async ({ checkoutPage, orderConfirmationPage, createdOrders }) => {
    await checkoutPage.placeOrder(country);

    createdOrders.push(await orderConfirmationPage.getOrderId());
});
