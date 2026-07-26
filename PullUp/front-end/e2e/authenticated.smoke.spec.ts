import { test, expect } from '@playwright/test';

test.describe('Authenticated smoke', () => {
  test('dashboard loads for logged-in user', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/?$/);
    await expect(page).not.toHaveURL(/\/auth/);
    await expect(page.getByRole('heading', { name: 'Upcoming Pullups' })).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  });

  test('sidebar navigation works', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main navigation' });

    await nav.getByRole('link', { name: 'Friends' }).click();
    await expect(page).toHaveURL(/\/friends/);
    await expect(page.getByRole('heading', { name: 'My Friends' })).toBeVisible();

    await nav.getByRole('link', { name: 'Pullups' }).click();
    await expect(page).toHaveURL(/\/pullups/);
    await expect(page.getByRole('heading', { name: 'My Pullups' })).toBeVisible();

    await nav.getByRole('link', { name: 'Map' }).click();
    await expect(page).toHaveURL(/\/map/);
    await expect(nav).toBeVisible();

    await nav.getByRole('link', { name: 'Profile' }).click();
    await expect(page).toHaveURL(/\/profile/);
    await expect(page.getByRole('heading', { name: 'Profile' }).first()).toBeVisible();

    await nav.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL(/\/?$/);
    await expect(page.getByRole('heading', { name: 'Upcoming Pullups' })).toBeVisible();
  });

  test('logout returns to auth', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.getByRole('heading', { name: 'Profile' }).first()).toBeVisible();

    await page.getByRole('button', { name: 'Log out' }).click();

    await page.waitForURL(/\/auth/, { timeout: 60_000 });
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
  });
});
