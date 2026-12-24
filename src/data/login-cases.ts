import path from 'node:path';
import { readSheet } from '../utils/excel';

const workbook = path.resolve(__dirname, '../../test-data/login-test-data.xlsx');

export type LoginCase = {
    caseId: string;
    username: string;
    password: string;
    expectedOutcome: 'success' | 'failure';
    expectedMessage: string;
};

/** Replaces a "{{NAME}}" cell with the environment variable NAME. */
function resolve(value: string): string {
    const name = /^\{\{(\w+)\}\}$/.exec(value.trim())?.[1];
    if (!name) return value;

    const resolved = process.env[name]?.trim();
    if (!resolved) throw new Error(`Login data needs environment variable "${name}".`);
    return resolved;
}

export async function readLoginCases(): Promise<LoginCase[]> {
    const rows = await readSheet(workbook, 'LoginCases');
    if (!rows.length) throw new Error('LoginCases sheet has no test cases.');

    return rows.map(row => {
        const { caseId, username, password, expectedOutcome, expectedMessage } = row;
        const validOutcome = expectedOutcome === 'success' || expectedOutcome === 'failure';
        if (!caseId || !username || !password || !validOutcome
            || (expectedOutcome === 'failure' && !expectedMessage)) {
            throw new Error(`Invalid login case: "${caseId || '(no caseId)'}".`);
        }
        return {
            caseId,
            username: resolve(username),
            password: resolve(password),
            expectedOutcome,
            expectedMessage,
        };
    });
}
