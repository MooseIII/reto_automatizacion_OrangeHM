import { Page, expect } from '@playwright/test';

export class PimPage {
  constructor(private page: Page) {}

  async goToPIM() {
    await this.page.getByText('PIM').click();
  }

  async clickAdd() {
    await this.page.getByRole('button', { name: 'Add' }).click();
  }

  async fillEmployee(firstName: string, middleName: string,lastName: string) {
    await this.page.locator('[name="firstName"]').fill(firstName);
    await this.page.locator('[name="middleName"]').fill(middleName);
    await this.page.locator('[name="lastName"]').fill(lastName);
  }

  async uploadPhoto(filePath: string) {
    await this.page.locator('input[type="file"]').setInputFiles('C:\\Users\\Camilo Preciado\\Downloads\\playwright-pom-project\\Linktic.jpg');
  }

async save() {
  await Promise.all([
    this.page.waitForURL(/viewPersonalDetails/),
    this.page.getByRole('button', { name: 'Save' }).click()
  ]);

  // Validación adicional para asegurar carga completa
  await this.page.getByRole('heading', { name: 'Personal Details' })
    .waitFor({ state: 'visible' });
}

async validateEmployeeCreated(firstName: string, middleName: string, lastName: string) {
  await expect(this.page.locator('[name="firstName"]')).toHaveValue(firstName);
  await expect(this.page.locator('[name="middleName"]')).toHaveValue(middleName);
  await expect(this.page.locator('[name="lastName"]')).toHaveValue(lastName);
}
}
