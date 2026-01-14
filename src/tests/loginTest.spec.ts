import { test, expect } from '@playwright/test';
import LoginPage from '../pages/LoginPage';

test('test', async ({ page }) => {
  const loginPage = new LoginPage(page)

  await loginPage.navigateToLoginPage();
  await loginPage.fillUsername("doanvanhungcntt@gmail.com")
  await loginPage.fillPassword("@Abcd123")

  const homePage = await loginPage.clickLoginButton()
  await homePage.expectServiceTitleToBeVisible();
}); 