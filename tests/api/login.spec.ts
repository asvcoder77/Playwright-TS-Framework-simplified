import { test, expect } from '@playwright/test';
import { env } from '../../config/env';

const loginEndpoint = '/api/ecom/auth/login';

test('login returns an authentication token', async ({ request }) => {
    const { email, password } = env.accounts[0];
    const response = await request.post(loginEndpoint, {
        data: { userEmail: email, userPassword: password },
    });

    await expect(response).toBeOK();
    expect((await response.json()).token).toBeTruthy();
});

test('login rejects invalid credentials', async ({ request }) => {
    const response = await request.post(loginEndpoint, {
        data: { userEmail: 'invalid-api-user@example.com', userPassword: 'invalid-password' },
    });

    await expect(response).not.toBeOK();
    expect((await response.json()).token).toBeUndefined();
});
