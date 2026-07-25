import { test, expect } from '@playwright/test';

test.describe('Friends mutate', () => {
  test('accepts Joey incoming friend request', async ({ page }) => {
    await page.goto('/friends');
    await expect(page.getByRole('heading', { name: 'Incoming Friend Requests' })).toBeVisible();

    const joeyRequest = page.locator('.friendInvite').filter({ hasText: 'Joey' });
    await expect(joeyRequest).toBeVisible();
    await joeyRequest.getByRole('button', { name: 'Accept' }).click();

    await expect(page.getByRole('alert').filter({ hasText: 'Friend request accepted' })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.locator('.friendInvite').filter({ hasText: 'Joey' })).toHaveCount(0);
    await expect(page.locator('.myFriendsGrid .friendCardName', { hasText: 'Joey' })).toBeVisible();
  });

  test('creates and deletes a social circle', async ({ page }) => {
    const circleName = 'E2E Circle';

    await page.goto('/friends');
    await expect(page.getByRole('heading', { name: 'My Circles' })).toBeVisible();

    await page.getByRole('button', { name: 'Create Circle' }).click();

    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('Create Circle')).toBeVisible();

    await dialog.locator('input').first().fill(circleName);
    await dialog.getByRole('button', { name: 'Add attendees' }).click();

    await dialog.getByText('Charlie', { exact: true }).click();
    await dialog.getByText('Diana', { exact: true }).click();
    await dialog.getByRole('button', { name: 'Confirm' }).click();

    await dialog.getByRole('button', { name: 'Create', exact: true }).click();

    const circleCard = page.locator('.circle').filter({ hasText: circleName });
    await expect(circleCard.locator('.circleName')).toBeVisible({ timeout: 15_000 });

    await circleCard.locator('.circleChipWrap').hover();
    await circleCard.locator('.circleChipRemove').click();

    const deleteDialog = page.getByRole('dialog');
    await expect(deleteDialog.getByText('Delete Circle')).toBeVisible();
    await deleteDialog.getByRole('button', { name: 'Delete', exact: true }).click();

    await expect(page.getByRole('alert').filter({ hasText: 'Circle deleted.' })).toBeVisible({
      timeout: 15_000,
    });
    await expect(page.locator('.circleName', { hasText: circleName })).toHaveCount(0);
  });
});
