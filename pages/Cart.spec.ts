
import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartIcon: Locator;
  readonly clearCartButton: Locator;
  readonly promoCodeInput: Locator;
  readonly applyButton: Locator;
  readonly checkoutButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartIcon = page.locator('a[href="cart.html"]');
    this.clearCartButton = page.getByRole('button', { name: 'Clear cart' });
    this.promoCodeInput = page.getByPlaceholder('e.g. WAY2SAVE');
    this.applyButton = page.getByRole('button', { name: 'Apply', exact: true });
    this.checkoutButton = page.getByTestId('cart_checkout_button');
    this.emptyCartMessage = page.getByTestId('cart_empty');
  }

  async addProductToCart(productId: string) {
    await this.page.getByTestId('add_to_cart_' + productId).click();
  }

  async clickCart() {
    await this.cartIcon.click();
  }

  getProductName(productName: string) {
    return this.page.locator('#cart_layout').getByText(productName, { exact: true });
  }

  async clickClearCart() {
    await this.clearCartButton.click();
  }

  async enterPromoCode(promoCode: string) {
    await this.promoCodeInput.fill(promoCode);
  }

  async clickApply() {
    await this.applyButton.click();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
  }
}
