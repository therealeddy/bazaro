import { expect, type Page, test } from '@playwright/test';

import { type Account, createAccount, messages } from './helpers';

const { dashboard, login, register, sessionsApi } = messages;

async function signUp(page: Page, account: Account) {
  await page.goto('/register');
  await page.getByLabel(register.name, { exact: true }).fill(account.name);
  await page.getByLabel(register.email, { exact: true }).fill(account.email);
  await page.getByLabel(register.nickname, { exact: true }).fill(account.nickname);
  await page.getByLabel(register.password, { exact: true }).fill(account.password);
  await page.getByLabel(register.passwordConfirmation, { exact: true }).fill(account.password);
  await page.getByRole('button', { name: register.submit }).click();
}

async function logIn(page: Page, loginValue: string, password: string) {
  await page.getByLabel(login.login, { exact: true }).fill(loginValue);
  await page.getByLabel(login.password, { exact: true }).fill(password);
  await page.getByRole('button', { name: login.submit }).click();
}

test('creates an account, logs in and logs out', async ({ page }) => {
  const account = createAccount();

  await signUp(page, account);

  await expect(page.getByText(register.success.title, { exact: true })).toBeVisible();
  await expect(page).toHaveURL('/login');

  await logIn(page, account.nickname, account.password);

  await expect(page).toHaveURL('/');
  await expect(page.getByText(account.email)).toBeVisible();

  await page.getByRole('button', { name: dashboard.logout }).click();

  await expect(page).toHaveURL('/login');
});

test('refuses a wrong password', async ({ page }) => {
  const account = createAccount();
  await signUp(page, account);
  await expect(page).toHaveURL('/login');

  await logIn(page, account.email, 'Wrong123!');

  await expect(page.getByText(sessionsApi.errors.invalidCredentials)).toBeVisible();
  await expect(page).toHaveURL('/login');
});

test('keeps the session after reloading the page', async ({ page }) => {
  const account = createAccount();
  await signUp(page, account);
  await logIn(page, account.nickname, account.password);
  await expect(page).toHaveURL('/');

  await page.reload();

  await expect(page.getByRole('button', { name: dashboard.logout })).toBeVisible();
});
