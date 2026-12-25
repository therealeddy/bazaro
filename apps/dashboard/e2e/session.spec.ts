import { expect, test } from './fixtures';
import { messages } from './helpers';

const { dashboard, login } = messages;

test('keeps the session after reloading the page', async ({ loggedInPage: page }) => {
  await page.goto('/');

  await page.reload();

  await expect(page.getByRole('button', { name: dashboard.logout })).toBeVisible();
});

test('logs out and blocks the dashboard again', async ({ loggedInPage: page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: dashboard.logout }).click();
  await expect(page).toHaveURL('/login');

  await page.goto('/');
  await expect(page.getByRole('heading', { name: login.title })).toBeVisible();
});
