import { test, expect, loggedOut } from '../../src/fixtures/test';
import { country, product } from '../../src/data/shop';

test.use({ storageState: loggedOut });

test('user can log in, buy a product and see the order', async ({
    page, account, loginPage, dashboardPage, cartPage, checkoutPage,
    orderConfirmationPage, ordersPage, createdOrders,
}) => {
    await test.step('log in', async () => {
        await loginPage.goto();
        await loginPage.login(account.email, account.password);
        await expect(page).toHaveURL(/\/dashboard\/dash$/);
    });

    await test.step('start with an empty cart', async () => {
        await dashboardPage.openCart();
        await cartPage.clear();
        await dashboardPage.goto();
    });

    await test.step('add the product and check out', async () => {
        await dashboardPage.addProductToCart(product.name);
        await dashboardPage.openCart();
        await expect(cartPage.product(product.name)).toBeVisible();
        await cartPage.checkout();
        await checkoutPage.placeOrder(country);
    });

    await test.step('verify the order history', async () => {
        const orderId = await orderConfirmationPage.getOrderId();
        createdOrders.push(orderId);
        expect(orderId).toBeTruthy();

        await orderConfirmationPage.openOrders();
        await expect(ordersPage.order(orderId)).toContainText(product.name);
    });
});
