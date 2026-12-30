import { expect, test } from '@playwright/test';

import { createAccount, messages } from './helpers';

const { register } = messages;

test('creates an account and sends to the login page', async ({ page }) => {
  const account = createAccount();
  await page.goto('/register');

  await page.getByLabel(register.name, { exact: true }).fill(account.name);
  await page.getByLabel(register.email, { exact: true }).fill(account.email);
  await page.getByLabel(register.nickname, { exact: true }).fill(account.nickname);
  await page.getByLabel(register.password, { exact: true }).fill(account.password);
  await page.getByLabel(register.passwordConfirmation, { exact: true }).fill(account.password);
  await page.getByRole('button', { name: register.submit }).click();

  await expect(page.getByText(register.success.title, { exact: true })).toBeVisible();
  await expect(page).toHaveURL('/login');
});
