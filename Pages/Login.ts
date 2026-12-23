import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
  page: Page;
  emailInput: Locator;
  passwordInput: Locator;
  loginButton: Locator;
  errorAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('#txt-email');
    this.passwordInput = page.locator('#txt-password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorAlert = page.locator('.alert-danger, .invalid-feedback, .text-danger').first();
  }

  async goto() {
    await this.page.goto('https://ecom.gotechmasters.com/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.clear();
    await this.emailInput.fill(email);
    await this.passwordInput.clear();
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.page).not.toHaveURL('https://ecom.gotechmasters.com/login', { timeout: 15000 });
  }

  async verifyErrorMessage() {
    await expect(this.errorAlert).toBeVisible();
  }
}