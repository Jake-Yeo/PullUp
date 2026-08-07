import { test, expect, type Locator, type Page } from '@playwright/test';

function tomorrowDay() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.getDate();
}

async function pickTomorrow(createDialog: Locator, page: Page) {
  await createDialog.getByRole('button', { name: /choose date/i }).click();
  await page.getByRole('gridcell', { name: String(tomorrowDay()), exact: true }).click();
  await expect(createDialog.locator('#pullup-date')).not.toHaveValue('');
}

async function pickTime(createDialog: Locator, page: Page, hour: string, minute: string, meridiem: 'AM' | 'PM') {
  await createDialog.getByRole('button', { name: /choose time/i }).click();

  const listboxes = page.getByRole('listbox');
  await expect(listboxes).toHaveCount(3);

  // MUI digital clock options use accessible names like "3 hours" / "0 minutes",
  // so match on visible text rather than getByRole name.
  await listboxes.nth(0).getByText(hour, { exact: true }).click();
  await listboxes.nth(1).getByText(minute, { exact: true }).click();
  await listboxes.nth(2).getByText(meridiem, { exact: true }).click();

  // Do not press Escape — MUI Dialog treats it as "close modal".
  await createDialog.locator('#pullup-title').click();
  await expect(page.getByRole('listbox')).toHaveCount(0);
  await expect(createDialog.locator('#pullup-time')).not.toHaveValue('');
}

test.describe('Pullups mutate', () => {
  test('creates a pullup with an invitee and opens its details', async ({ page }) => {
    test.setTimeout(60_000);

    const title = 'E2E Pullup';

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Upcoming Pullups' })).toBeVisible();

    await page
      .locator('.header')
      .filter({ hasText: 'Upcoming Pullups' })
      .getByRole('button', { name: 'Create' })
      .click();

    const createDialog = page.getByRole('dialog').filter({ hasText: 'Create Pullup' });
    await expect(createDialog.getByText('Create Pullup')).toBeVisible();

    await createDialog.locator('#pullup-title').fill(title);
    await pickTomorrow(createDialog, page);
    await pickTime(createDialog, page, '03', '00', 'PM');

    await createDialog.getByRole('button', { name: 'Add attendees' }).click();
    await expect(createDialog.getByRole('button', { name: 'Confirm' })).toBeVisible();
    await createDialog.getByText('Heaton', { exact: true }).click();

    // Confirm unmounts when returning to the form; native click avoids Playwright
    // retrying against a detached node for the full test timeout.
    await createDialog.getByRole('button', { name: 'Confirm' }).evaluate((btn: HTMLButtonElement) => btn.click());
    const createButton = createDialog.getByRole('button', { name: 'Create', exact: true });
    await expect(createButton).toBeEnabled({ timeout: 10_000 });
    await createButton.click();

    await expect(page.getByRole('alert').filter({ hasText: 'Pullup created successfully.' })).toBeVisible({
      timeout: 15_000,
    });

    // Successful create opens the details drawer for the new pullup
    const details = page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: title }) });
    await expect(details).toBeVisible({ timeout: 15_000 });
    await expect(details.getByText('Hosted by David')).toBeVisible();
  });
});
