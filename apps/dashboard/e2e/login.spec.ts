import type { Page } from '@playwright/test';

import { expect, test } from './fixtures';
import { messages } from './helpers';

const { loggedLayout, login, sessionsApi } = messages;

async function submitLogin(page: Page, loginValue: string, password: string) {
  await page.goto('/login');
  await page.getByLabel(login.login, { exact: true }).fill(loginValue);
  await page.getByLabel(login.password, { exact: true }).fill(password);
  await page.getByRole('button', { name: login.submit }).click();
}

test('sends a guest to the login page', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('heading', { name: login.title })).toBeVisible();
});

test('logs in with the nickname and opens the dashboard', async ({ page, account }) => {
  await submitLogin(page, account.nickname, account.password);

  await expect(page).toHaveURL('/');
  await expect(page.getByText(account.email)).toBeVisible();
  await expect(page.getByRole('button', { name: loggedLayout.logout })).toBeVisible();
});

test('refuses a wrong password', async ({ page, account }) => {
  await submitLogin(page, account.email, 'Wrong123!');

  await expect(
    page.getByText(sessionsApi.errors.invalidCredentials, { exact: true }),
  ).toBeVisible();
  await expect(page).toHaveURL('/login');
});
