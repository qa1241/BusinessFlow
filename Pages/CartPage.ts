import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  page: Page;
  checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page
      .locator('button[name="checkout"]:visible, button:has-text("Checkout"):visible, a:has-text("Checkout"):visible')
      .first();
  }

  async gotoCart() {
    await this.page.goto('https://ecom.gotechmasters.com/cart');
  }

  async verifyItemInCart(productName: string) {
    await expect(this.page.locator('table').getByText(productName)).toBeVisible();
  }

  async removeItemFromCart(productName: string) {
    const row = this.page.locator('tr', { hasText: productName });

   
    this.page.once('dialog', (dialog) => dialog.accept());

    await row.locator('a.remove-cart-item, a[href*="remove"], .fi-rs-trash').first().click();
    await this.page.waitForLoadState('networkidle');
    await expect(row).toHaveCount(0, { timeout: 15000 });
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
