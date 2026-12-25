import { expect, type Page, test as base } from '@playwright/test';

import { type Account, createAccount, servers } from './helpers';

type Fixtures = {
  account: Account;
  loggedInPage: Page;
};

export const test = base.extend<Fixtures>({
  account: async ({ request }, use) => {
    const account = createAccount();
    const response = await request.post(`${servers.apiUrl}/users`, { data: account });
    expect(response.status()).toBe(201);

    await use(account);
  },

  loggedInPage: async ({ page, account }, use) => {
    const response = await page.request.post(`${servers.apiUrl}/sessions`, {
      data: { login: account.nickname, password: account.password },
    });
    expect(response.status()).toBe(204);

    await use(page);
  },
});

export { expect };
