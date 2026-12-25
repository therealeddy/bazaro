import { expect, test } from '@playwright/test';

import { messages } from './helpers';

test('sends a guest to the login page', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL('/login');
  await expect(page.getByRole('heading', { name: messages.login.title })).toBeVisible();
});
