import { Page, Locator } from '@playwright/test';

export class ShopPage {
  page: Page;
  shopLink: Locator;
  qtyInput: Locator;
  addToCartButton: Locator;
  addToWishlistButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.shopLink = page.getByRole('link', { name: 'Shop', exact: true }).first();
    this.qtyInput = page.locator('input.qty-val, input[name="qty"]').first();
    this.addToCartButton = page.getByRole('button', { name: /Add to cart/i }).first();
    this.addToWishlistButton = page.locator('.action-btn[aria-label*="Wishlist"], a.add-to-wishlist, button.add-to-wishlist').first();
  }

  async gotoShop() {
    await this.shopLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async selectProduct(productName: string) {
    await this.page.getByRole('link', { name: productName }).first().click();
  }

  async setQuantity(qty: string) {
    await this.qtyInput.fill(qty);
  }

  async addToCart() {
    await this.addToCartButton.click();
    await this.page.waitForTimeout(1000);
  }

  async addToWishlist() {
    await this.addToWishlistButton.click();
    await this.page.waitForTimeout(1000);
  }
}