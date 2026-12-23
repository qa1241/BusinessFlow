import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {
  page: Page;
  nameInput: Locator;
  emailInput: Locator;
  passwordInput: Locator;
  confirmPasswordInput: Locator;
  termsCheckbox: Locator;
  registerButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator('#txt-name');
    this.emailInput = page.locator('#txt-email');
    this.passwordInput = page.locator('#txt-password');
    this.confirmPasswordInput = page.locator('#txt-password-confirmation');
    this.termsCheckbox = page.locator('#agree-terms-and-policy');
    this.registerButton = page.getByRole('button', { name: 'Register' });
  }

  async goto() {
    await this.page.goto('https://ecom.gotechmasters.com/register');
  }

  async registerUser(name: string, email: string, password: string) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    if (await this.termsCheckbox.isVisible()) {
      await this.termsCheckbox.check({ force: true });
    }
    await this.registerButton.click();
  }

  async verifyRegistrationSuccess() {
    const successAlert = this.page.locator('.alert-success, .text-success');
    await expect(
      successAlert.or(this.page.locator('.header-info-right, .account-menu')).first()
    ).toBeVisible({ timeout: 15000 });
  }
}