import { Page, Locator, expect } from '@playwright/test';
export class CheckoutPage {
  page: Page;
  nameInput: Locator;
  emailInput: Locator;
  phoneInput: Locator;
  stateInput: Locator;
  cityInput: Locator;
  addressInput: Locator;
  zipInput: Locator;
  codLabel: Locator;
  placeOrderButton: Locator;
  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByPlaceholder('Full Name');
    this.emailInput = page.getByPlaceholder('Email');
    this.phoneInput = page.getByPlaceholder('Phone');
    this.stateInput = page.getByPlaceholder('State');
    this.cityInput = page.getByPlaceholder('City');
    this.addressInput = page.getByPlaceholder('Address');
    this.zipInput = page.getByPlaceholder('Zip code');
    this.codLabel = page.locator('label[for="payment_cod"]');
    this.placeOrderButton = page.getByRole('button', { name: 'Checkout' });
  }
async completeCheckout(details: {
    name: string;
    phone: string;
    email: string;
    state: string;
    city: string;
    address: string;
  }) {
    // Only fill shipping fields if no saved address is pre-selected
    if (await this.nameInput.isVisible()) {
      await this.nameInput.fill(details.name);
      await this.emailInput.fill(details.email);
      await this.phoneInput.fill(details.phone);
      await this.stateInput.fill(details.state);
      await this.cityInput.fill(details.city);
      await this.addressInput.fill(details.address);
      await this.zipInput.fill('682001');
      await this.page.waitForLoadState('networkidle');
    }

    await expect(this.placeOrderButton).toBeEnabled({ timeout: 15000 });
    await this.codLabel.click();
    await this.page.waitForLoadState('networkidle');
    await expect(this.placeOrderButton).toBeEnabled({ timeout: 15000 });

    await this.placeOrderButton.click();

    await expect(
      this.page.getByRole('heading', { name: 'Your order is successfully' })
    ).toBeVisible({ timeout: 30000 });
  }
}
