import { test as base, expect } from '../../src/fixtures/test';
import { country, product } from '../../src/data/shop';

// Only these tests need an existing order, so the fixture lives here.
const test = base.extend<{ orderId: string }>({
    orderId: async (
        { emptyCart, page, dashboardPage, cartPage, checkoutPage, orderConfirmationPage, createdOrders },
        use,
    ) => {
        await dashboardPage.addProductToCart(product.name);
        await dashboardPage.openCart();
        await cartPage.checkout();
        await checkoutPage.placeOrder(country);

        const orderId = await orderConfirmationPage.getOrderId();
        createdOrders.push(orderId);

        await orderConfirmationPage.openOrders();
        await expect(page).toHaveURL(/\/dashboard\/myorders$/);
        await use(orderId);
    },
});

test('placed order is listed', async ({ ordersPage, orderId }) => {
    await expect(ordersPage.order(orderId)).toContainText(product.name);
});

test('order details can be viewed', async ({ page, ordersPage, orderId }) => {
    await ordersPage.viewOrder(orderId);

    await expect(page).toHaveURL(/\/dashboard\/order-details\//);
    await expect(page.getByText(orderId, { exact: true })).toBeVisible();
});

test('order can be deleted', async ({ ordersPage, orderId }) => {
    await ordersPage.deleteOrder(orderId);

    await expect(ordersPage.order(orderId)).toHaveCount(0);
});
