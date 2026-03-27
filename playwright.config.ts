import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  fullyParallel: false, // Flujo secuencial (importante para E2E)
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Evita conflictos de sesión

  reporter: 'html',

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'Chromium-E2E',
      testMatch: /.*\.spec\.ts/, // 👈 Detecta tu flujo-completo.spec.ts
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});