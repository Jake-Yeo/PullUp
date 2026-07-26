import { test, expect } from '@playwright/test';

test.describe('Unauthenticated smoke', () => {
  test('logged-out home redirects to /auth', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/auth/);
  });

  test('auth page shows Log In and Sign Up', async ({ page }) => {
    await page.goto('/auth');
    await expect(page.getByRole('heading', { name: 'Welcome to PullUp' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Sign Up' })).toBeVisible();
  });

  test('protected /friends redirects to /auth when logged out', async ({ page }) => {
    await page.goto('/friends');
    await expect(page).toHaveURL(/\/auth/);
  });
});
