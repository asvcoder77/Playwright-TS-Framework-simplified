import dotenv from 'dotenv';

// Precedence: shell/CI variables > .env.<TEST_ENV> > .env
const fromShell = process.env.TEST_ENV;
const testEnv = fromShell || dotenv.config({ processEnv: {}, quiet: true }).parsed?.TEST_ENV || 'qa';

if (!['qa', 'staging', 'production'].includes(testEnv)) {
    throw new Error(`TEST_ENV must be qa, staging or production. Received "${testEnv}".`);
}

dotenv.config({ path: [`.env.${testEnv}`, '.env'], quiet: true });

function required(name: string): string {
    const value = process.env[name]?.trim();
    if (!value) throw new Error(`Missing environment variable "${name}".`);
    return value;
}

const baseURL = required('BASE_URL');

export const env = {
    baseURL,
    apiBaseURL: process.env.API_BASE_URL?.trim() || new URL(baseURL).origin,
    accounts: [1, 2].map(n => ({
        email: required(`APP_EMAIL_${n}`),
        password: required(`APP_PASSWORD_${n}`),
        storageState: `playwright/.auth/user-${n}.json`,
    })),
};
