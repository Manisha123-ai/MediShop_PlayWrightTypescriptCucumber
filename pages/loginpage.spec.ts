
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordVisibilityControl: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.passwordVisibilityControl = page.getByTestId('toggle_password');
   this.signInButton = page.getByRole('button', { name: 'Sign in', exact: true });
  }

  async navigateToLoginPage(): Promise<void> {
    await this.page.goto('https://www.way2automation.com/MediShopWebApp/login.html?redirect=orders.html');
  }

  async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickPasswordVisibilityControl(): Promise<void> {
    await this.passwordVisibilityControl.click();
  }

  async clickSignInButton(): Promise<void> {
    await this.signInButton.click();
  }
}
