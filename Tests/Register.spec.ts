import { test } from '@playwright/test';
import { POManager } from '../Pages/POManager';
import testData from '../UtilFiles/Testdata.json';

test('Test 1: Register a User', async ({ page }) => {
  const poManager = new POManager(page);
  const registerPage = poManager.getRegisterPage();

  const uniqueEmail = `user_${Date.now()}@example.com`;

  await registerPage.goto();
  await registerPage.registerUser(testData.user.name, uniqueEmail, testData.user.password);
  await registerPage.verifyRegistrationSuccess();
});