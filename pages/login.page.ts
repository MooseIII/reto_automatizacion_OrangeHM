import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goTo() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com');
  }

  async validateURL() {
    await expect(this.page).toHaveURL(/orangehrmlive/);
  }

  async login(username: string, password: string) {
    await this.page.locator('[name="username"]').fill(username);
    await this.page.locator('[name="password"]').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async validateLoginSuccess() {
  await expect(
    this.page.getByRole('heading', { name: 'Dashboard' })
  ).toBeVisible();
}
}
