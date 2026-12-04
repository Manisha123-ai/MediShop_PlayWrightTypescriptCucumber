
import { Given, When, Then, world } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../utils/fixtures';
import { LoginPage } from '../pages/loginpage.spec';
import loginData from '../testData/loginData.json';

Given('User is on MediShop Login page', async () => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await loginPage.navigateToLoginPage();
});

Given('User selects {string} in MediShop Login page', (dataKey: string) => {
  const currentWorld = world as CustomWorld;
  currentWorld.selectedLogin = loginData[dataKey as keyof typeof loginData];
});


When('User enters "Email" in MediShop Login page', async () => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await loginPage.enterEmail(currentWorld.selectedLogin.email);
});

When('User enters "Password" in MediShop Login page', async () => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await loginPage.enterPassword(currentWorld.selectedLogin.password);
});

When('User clicks {string} control in MediShop Login page', async (controlLabel: string) => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await expect(loginPage.passwordVisibilityControl).toHaveAttribute('aria-label', controlLabel);
  await loginPage.clickPasswordVisibilityControl();
});

Then('Password is masked in MediShop Login page', async () => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
});

Then('Password is visible in MediShop Login page', async () => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
});

Then('The password visibility control is labeled {string}', async (controlLabel: string) => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await expect(loginPage.passwordVisibilityControl).toHaveAttribute('aria-label', controlLabel);
});

When('User clicks on "Sign in" button in MediShop Login page', async () => {
  const currentWorld = world as CustomWorld;
  const loginPage = new LoginPage(currentWorld.page);
  await loginPage.clickSignInButton();
});

Then('Verify user is logged in successfully', async () => {
  const currentWorld = world as CustomWorld;
  await expect(currentWorld.page).toHaveURL(/orders\.html/);
  
});

Then('Verify login error message is displayed in MediShop Login page', async () => {
  const currentWorld = world as CustomWorld;
  await expect(currentWorld.page).toHaveURL(/login\.html/);
  await expect(currentWorld.page.locator('#login_alert')).toBeVisible();
});

Then('Verify {string} field validation is displayed in MediShop Login page', async (field: string) => {
  const currentWorld = world as CustomWorld;

  if (field === 'Email') {
    await expect(currentWorld.page).toHaveURL(/login\.html/);
    await expect(currentWorld.page.locator('#email_id_error span')).toHaveText('Email is required');
  }
  else if (field === 'Password') {
    await expect(currentWorld.page.locator('input[type="password"]:invalid')).toBeVisible();
  }
  else {
    throw new Error('Unknown field: ' + field);
  }
});
