import { test } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { PimPage } from '../pages/pim.page';
import { DirectoryPage } from '../pages/directory.page';

test('Flujo completo: URL → Login → Registro con foto → Búsqueda', async ({ page }) => {
  const login = new LoginPage(page);
  const pim = new PimPage(page);
  const directory = new DirectoryPage(page);

  const firstName = 'Oscar';
  const middleName = 'Alberto';
  const lastName = 'Rodriguez';

  const photoPath = 'tests/fixtures/photo.jpg';

  await login.goTo();
  await login.validateURL();

  await login.login('Admin', 'admin123');
  await login.validateLoginSuccess();

  await pim.goToPIM();
  await pim.clickAdd();
  await pim.fillEmployee(firstName, middleName, lastName);
  await pim.uploadPhoto(photoPath);
  await pim.save();

  // ✅ Ir primero a Directory
  await directory.goToDirectory();

  // ✅ Usar la nueva firma correcta
  await directory.searchByName(firstName, lastName);
  await directory.clickSearch();

  // ✅ Validación consistente
  await directory.validateSearchResult(firstName, lastName);
});