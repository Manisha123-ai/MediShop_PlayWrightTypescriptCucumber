
import { When, Then, world } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../utils/fixtures';
import { CartPage } from '../pages/Cart.spec';
import cartData from '../testdata/cartData.json';

function getProduct(dataKey: string) {
  if (dataKey === 'vitaminC') {
    return cartData.vitaminC;
  }
  else if (dataKey === 'dolo') {
    return cartData.dolo;
  }
  else {
    throw new Error('Invalid product: ' + dataKey);
  }
}

When('User adds {string} to Cart in MediShop Products page', async (dataKey: string) => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  const product = getProduct(dataKey);
  await cartPage.addProductToCart(product.productId);
});

When('User clicks on "Cart" icon in MediShop Products page', async () => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  await cartPage.clickCart();
  await expect(currentWorld.page).toHaveURL(/cart\.html/);
});

Then('Verify {string} is displayed in MediShop Cart page', async (dataKey: string) => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  const product = getProduct(dataKey);
  await expect(cartPage.getProductName(product.productName)).toBeVisible();
  console.log('Product added to Cart: ' + product.productName);
});

When('User clicks on "Secure checkout" button in MediShop Cart page', async () => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  await cartPage.clickCheckout();
});

Then('Verify MediShop Checkout page is displayed', async () => {
  const currentWorld = world as CustomWorld;
  await expect(currentWorld.page).toHaveURL(/\/checkout\.html/);
  console.log('Checkout page displayed successfully');
});

When('User clicks on "Clear cart" button in MediShop Cart page', async () => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  await cartPage.clickClearCart();
});

Then('Verify empty Cart message is displayed in MediShop Cart page', async () => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  await expect(cartPage.emptyCartMessage).toBeVisible();
  console.log(await cartPage.emptyCartMessage.innerText());
});

When('User enters "Promo code" in MediShop Cart page', async () => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  await cartPage.enterPromoCode(cartData.invalidPromoCode.code);
});

When('User clicks on "Apply" button in MediShop Cart page', async () => {
  const currentWorld = world as CustomWorld;
  const cartPage = new CartPage(currentWorld.page);
  await cartPage.clickApply();
});


Then('Verify promo code error message is displayed in MediShop Cart page', async () => {
  const currentWorld = world as CustomWorld;
  const errorMessage = currentWorld.page.getByText('That promo code is not valid', { exact: true });
  await expect(errorMessage).toBeVisible();
  console.log('Validation Message: ' + await errorMessage.innerText());
});
