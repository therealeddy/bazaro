import { expect, test } from './fixtures';
import { messages, servers } from './helpers';

const { oauth } = messages;

test('sends the user to Google with a PKCE request', async ({ page, context }) => {
  await page.goto('/login');
  const googleLink = await page.getByRole('link', { name: oauth.google }).getAttribute('href');

  const response = await page.request.get(googleLink ?? '', { maxRedirects: 0 });
  const googleRequest = new URL(response.headers().location ?? '');
  const state = googleRequest.searchParams.get('state');

  expect(response.status()).toBe(302);
  expect(googleRequest.origin).toBe('https://accounts.google.com');
  expect(googleRequest.searchParams.get('client_id')).toBeTruthy();
  expect(googleRequest.searchParams.get('redirect_uri')).toBe(
    `${servers.apiUrl}/auth/google/callback`,
  );
  expect(googleRequest.searchParams.get('response_type')).toBe('code');
  expect(googleRequest.searchParams.get('code_challenge_method')).toBe('S256');
  expect(googleRequest.searchParams.get('code_challenge')).toBeTruthy();
  expect(state).toBeTruthy();
  expect(await context.cookies(`${servers.apiUrl}/auth`)).toContainEqual(
    expect.objectContaining({ value: state, httpOnly: true }),
  );
});

test('brings the user back to the login page when Google fails', async ({ page }) => {
  await page.goto(`${servers.apiUrl}/auth/google/callback?code=invalid&state=invalid`);

  await expect(page).toHaveURL('/login?error=oauth');
  await expect(page.getByText(oauth.error)).toBeVisible();
});
