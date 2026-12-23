import { Page } from '@playwright/test';
import { RegisterPage } from './Register';
import { LoginPage } from './Login';
import { ShopPage } from './ShopPage';
import { CartPage } from './CartPage';
import { WishlistPage } from './WishlistPage';
import { CheckoutPage } from './CheckoutPage';

export class POManager {
  page: Page;
  registerPage: RegisterPage;
  loginPage: LoginPage;
  shopPage: ShopPage;
  cartPage: CartPage;
  wishlistPage: WishlistPage;
  checkoutPage: CheckoutPage;

  constructor(page: Page) {
    this.page = page;
    this.registerPage = new RegisterPage(page);
    this.loginPage = new LoginPage(page);
    this.shopPage = new ShopPage(page);
    this.cartPage = new CartPage(page);
    this.wishlistPage = new WishlistPage(page);
    this.checkoutPage = new CheckoutPage(page);
  }

  getRegisterPage() {
    return this.registerPage;
  }

  getLoginPage() {
    return this.loginPage;
  }

  getShopPage() {
    return this.shopPage;
  }

  getCartPage() {
    return this.cartPage;
  }

  getWishlistPage() {
    return this.wishlistPage;
  }

  getCheckoutPage() {
    return this.checkoutPage;
  }
}