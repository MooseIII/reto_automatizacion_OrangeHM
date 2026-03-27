import { Page, expect } from '@playwright/test';

export class DirectoryPage {
  constructor(private page: Page) {}

  async goToDirectory() {
    await this.page.getByRole('link', { name: 'Directory' }).click();
  }

  async searchByName(firstName: string, lastName: string) {
    const input = this.page.getByPlaceholder('Type for hints...');
    
    // Llenar solo el nombre para activar el autocomplete
    await input.fill(firstName);

    // Esperar y seleccionar opción válida del dropdown
    const option = this.page
      .locator('div[role="option"]')
      .filter({ hasText: lastName })
      .first();

    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  async clickSearch() {
    await this.page.getByRole('button', { name: 'Search' }).click();
  }

  async validateSearchResult(firstName: string, lastName: string) {
   await expect(
  this.page.getByText(new RegExp(`${firstName}.*${lastName}`))
).toBeVisible();
  }
}