# Playwright TypeScript Framework

Playwright Test automation framework for UI, API, and end-to-end testing.

## Project layout

- `config/env.ts`: environment variables and test accounts
- `src/pages/`: page objects
- `src/fixtures/test.ts`: page objects, account, cart and order cleanup fixtures
- `src/data/`, `src/utils/`: test data and the Excel reader
- `tests/`: `setup`, `api`, `ui`, `e2e`
- `test-data/`: login workbook

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Set `BASE_URL`, `API_BASE_URL`, and valid test-account credentials in `.env`.
4. Run tests with `npm test`.

Use the environment scripts to select a target:

```powershell
npm run test:qa
npm run test:staging
npm run test:production
```

Run specific test groups:

```powershell
npm run test:api
npm run test:login
npm run test:e2e
npm run typecheck
```

## Allure reports

All test runs generate both the Playwright HTML report and Allure result files.
After running tests, generate and open the Allure report:

```powershell
npm test
npm run report:allure
```

The Allure CLI requires Java on `PATH`.

Do not commit real credentials or generated authentication state.
