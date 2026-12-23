import { Page, expect } from '@playwright/test';

export class WishlistPage {
  page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async gotoWishlist() {
    await this.page.goto('https://ecom.gotechmasters.com/wishlist');
  }

  async verifyItemInWishlist(productName: string) {
    await expect(this.page.locator('table').getByText(productName)).toBeVisible();
  }

  async addWishlistItemToCart(productName: string) {
    const row = this.page.locator('tr', { hasText: productName });
    await row.locator('a:has-text("Add"), button:has-text("Add"), .add-to-cart-button, .fi-rs-shopping-bag').first().click();
    await this.page.waitForTimeout(1000);
  }
}