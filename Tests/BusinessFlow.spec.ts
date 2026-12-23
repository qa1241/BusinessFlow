import { test } from '@playwright/test';
import { POManager } from '../Pages/POManager';
import testData from '../UtilFiles/Testdata.json';

test.describe('TMCart Login and Business Flow', () => {
  let poManager: POManager;

  test.beforeEach(async ({ page }) => {
    poManager = new POManager(page);
  });

  test('Test 1: Login Validation and Valid Login', async () => {
    const loginPage = poManager.getLoginPage();

    // 1. Validate error message with wrong credentials
    await loginPage.goto();
    await loginPage.login(testData.invalidUser.email, testData.invalidUser.password);
    await loginPage.verifyErrorMessage();

    // 2. Log in with valid registered user credentials
    await loginPage.login(testData.user.email, testData.user.password);
    await loginPage.verifyLoginSuccess();
  });

  test.describe('Authenticated Business Flow', () => {
    // Hook: Automatically logs in before running the business flow test
    test.beforeEach(async () => {
      const loginPage = poManager.getLoginPage();
      await loginPage.goto();
      await loginPage.login(testData.user.email, testData.user.password);
      await loginPage.verifyLoginSuccess();
    });

    test('Test 2: Business Flow - Cart, Wishlist, and Checkout', async () => {
      const shopPage = poManager.getShopPage();
      const cartPage = poManager.getCartPage();
      const wishlistPage = poManager.getWishlistPage();
      const checkoutPage = poManager.getCheckoutPage();

      // Part A: Shop -> Apple -> Qty 5 -> Add to Cart -> Verify -> Delete
      await shopPage.gotoShop();
      await shopPage.selectProduct(testData.products.firstItem);
      await shopPage.setQuantity(testData.products.firstQty);
      await shopPage.addToCart();

      await cartPage.gotoCart();
      await cartPage.verifyItemInCart(testData.products.firstItem);
      await cartPage.removeItemFromCart(testData.products.firstItem);

      // Part B: Shop -> Onion -> Add to Wishlist -> Verify -> Add to Cart -> Checkout
      await shopPage.gotoShop();
      await shopPage.selectProduct(testData.products.secondItem);
      await shopPage.addToWishlist();

      await wishlistPage.gotoWishlist();
      await wishlistPage.verifyItemInWishlist(testData.products.secondItem);
      await wishlistPage.addWishlistItemToCart(testData.products.secondItem);

      await cartPage.gotoCart();
      await cartPage.proceedToCheckout();
      await checkoutPage.completeCheckout(testData.checkout);
    });
  });
});