import { test as setup, expect } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const authFile = path.join(__dirname, '.auth/user.json');

// Workers may not inherit env loaded in playwright.config.ts — load here too.
dotenv.config({ path: path.resolve(__dirname, '../.env') });

setup('authenticate as David (alice@example.com) via Auth0', async ({ page }) => {
  setup.setTimeout(120_000);

  const email = process.env.E2E_AUTH0_EMAIL;
  const password = process.env.E2E_AUTH0_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'Missing E2E_AUTH0_EMAIL or E2E_AUTH0_PASSWORD. Add them to PullUp/front-end/.env (see .env.example).',
    );
  }

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  await page.goto('/auth');
  await page.getByRole('button', { name: 'Log In' }).click();

  // Auth0 New UL labels: "Email address" / "Password"
  const emailInput = page.getByRole('textbox', { name: /email/i });
  await emailInput.waitFor({ state: 'visible', timeout: 30_000 });
  await emailInput.click();
  await emailInput.fill(email);

  const passwordInput = page.getByRole('textbox', { name: /^password$/i });
  const primarySubmit = page
    .locator('button[data-action-button-primary="true"], button[name="action"][value="default"]')
    .first();

  // Identifier-first: password appears after submitting email.
  // Combined: both fields are already on the page.
  try {
    await passwordInput.waitFor({ state: 'visible', timeout: 3_000 });
  } catch {
    await primarySubmit.click();
    await passwordInput.waitFor({ state: 'visible', timeout: 15_000 });
  }

  // pressSequentially fires key events Auth0's React form needs; fill() alone
  // can leave the controlled password state empty and Auth0 returns
  // "Wrong email or password". Retry — Auth0 sometimes drops trailing keystrokes.
  await passwordInput.click();
  for (let attempt = 0; attempt < 3; attempt++) {
    await passwordInput.fill('');
    await passwordInput.pressSequentially(password, { delay: 40 });
    if ((await passwordInput.inputValue()) === password) break;
  }
  await expect(passwordInput).toHaveValue(password);

  await primarySubmit.click();

  // Back on the app; David (BorderAlice) is seeded so onboarding is skipped
  try {
    await page.waitForURL(
      (url) => url.origin.includes('localhost:5173') && !url.pathname.startsWith('/auth'),
      { timeout: 30_000 },
    );
  } catch (err) {
    const rejected = await page
      .getByText(/wrong email or password/i)
      .isVisible()
      .catch(() => false);
    if (rejected) {
      throw new Error(
        `Auth0 rejected credentials for ${email} (password length ${password.length}). ` +
          `Confirm the same email/password work manually at /auth, then match E2E_AUTH0_* in .env.`,
      );
    }
    throw err;
  }

  await expect(page.getByText('Loading user context...')).toHaveCount(0, { timeout: 60_000 });
  await expect(page.getByRole('heading', { name: 'Upcoming Pullups' })).toBeVisible({
    timeout: 30_000,
  });

  await page.context().storageState({ path: authFile });
});
