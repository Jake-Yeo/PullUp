import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const authFile = path.join(__dirname, 'e2e/.auth/user.json');

/**
 * E2E against http://localhost:5173.
 * Prefer `npm run test:e2e` (ephemeral compose stack + auto teardown).
 * Or `npm run test:e2e:dev` against an already-running stack.
 * Set E2E_AUTH0_EMAIL / E2E_AUTH0_PASSWORD in `.env` (see `.env.example`).
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testMatch: /auth\.smoke\.spec\.ts/,
    },
    {
      name: 'chromium-authenticated',
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
      dependencies: ['setup'],
      testMatch: /authenticated\.smoke\.spec\.ts/,
    },
    {
      name: 'chromium-mutating',
      use: {
        ...devices['Desktop Chrome'],
        storageState: authFile,
      },
      dependencies: ['setup'],
      // Mutating specs assume a fresh seed (ephemeral stack) and share pages,
      // so run them serially.
      fullyParallel: false,
      testMatch: /.*\.mutate\.spec\.ts/,
    },
  ],
});
