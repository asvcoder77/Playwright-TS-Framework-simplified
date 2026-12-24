import { test as base, expect } from '@playwright/test';
import { env } from '../../config/env';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { OrderConfirmationPage } from '../pages/order-confirmation.page';
import { OrdersPage } from '../pages/orders.page';

type TestFixtures = {
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
    orderConfirmationPage: OrderConfirmationPage;
    ordersPage: OrdersPage;
    /** Empties the cart and leaves the browser on the dashboard. */
    emptyCart: void;
    /** Push order IDs here; they are deleted after the test, pass or fail. */
    createdOrders: string[];
};

type WorkerFixtures = {
    account: (typeof env.accounts)[number];
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
    account: [async ({}, use, workerInfo) => {
        const account = env.accounts[workerInfo.parallelIndex];
        if (!account) throw new Error(`Only ${env.accounts.length} test accounts: lower --workers.`);
        await use(account);
    }, { scope: 'worker' }],

    storageState: async ({ account }, use) => use(account.storageState),

    loginPage: async ({ page }, use) => use(new LoginPage(page)),
    dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
    cartPage: async ({ page }, use) => use(new CartPage(page)),
    checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
    orderConfirmationPage: async ({ page }, use) => use(new OrderConfirmationPage(page)),
    ordersPage: async ({ page }, use) => use(new OrdersPage(page)),

    emptyCart: async ({ dashboardPage, cartPage }, use) => {
        await dashboardPage.goto();
        await dashboardPage.openCart();
        await cartPage.clear();
        await dashboardPage.goto();
        await use();
    },

    createdOrders: async ({ ordersPage }, use) => {
        const orderIds: string[] = [];
        await use(orderIds);
        for (const orderId of orderIds) {
            await ordersPage.deleteIfPresent(orderId);
        }
    },
});

/** Use in specs that must start logged out. */
export const loggedOut = { cookies: [], origins: [] };

export { expect };
