import { test, expect } from '@playwright/test';

function tomorrowParts() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return {
    yyyy: String(d.getFullYear()),
    mm: String(d.getMonth() + 1).padStart(2, '0'),
    dd: String(d.getDate()).padStart(2, '0'),
  };
}

test.describe('Pullups mutate', () => {
  test('creates a pullup with an invitee and shows it on the dashboard', async ({ page }) => {
    const title = 'E2E Pullup';
    const { yyyy, mm, dd } = tomorrowParts();

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Upcoming Pullups' })).toBeVisible();

    await page
      .locator('.header')
      .filter({ hasText: 'Upcoming Pullups' })
      .getByRole('button', { name: 'Create' })
      .click();

    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('Create Pullup')).toBeVisible();

    await dialog.locator('#pullup-title').fill(title);

    const dateField = dialog.locator('#pullup-date');
    await dateField.click();
    await dateField.pressSequentially(`${mm}${dd}${yyyy}`);

    const timeField = dialog.locator('#pullup-time');
    await timeField.click();
    await timeField.pressSequentially('1500');

    await dialog.getByRole('button', { name: 'Add attendees' }).click();
    await dialog.getByText('Charlie', { exact: true }).click();
    await dialog.getByRole('button', { name: 'Confirm' }).click();

    await dialog.getByRole('button', { name: 'Create', exact: true }).click();

    await expect(page.getByRole('alert').filter({ hasText: 'Pullup created successfully.' })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.getByText(title).first()).toBeVisible({ timeout: 15_000 });
  });
});
