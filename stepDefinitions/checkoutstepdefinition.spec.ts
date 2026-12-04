
import { When, Then, world } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { fakerEN_IN as faker } from '@faker-js/faker';
import { CustomWorld } from '../utils/fixtures';
import { CheckoutPage } from '../pages/Checkout.spec';
import checkoutData from '../testdata/CheckoutData.json';

When('User enters "Full name" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterFullName(faker.person.fullName());
});

When('User enters "Mobile number" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterMobileNumber('9' + faker.string.numeric(9));
});

When('User enters "Address" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterAddress(faker.location.streetAddress());
});

When('User enters "City" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterCity(faker.location.city());
});

When('User enters "State" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterState(faker.location.state());
});

When('User enters "Pincode" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterPincode('5' + faker.string.numeric(5));
});

When('User selects {string} in MediShop Checkout page', async (field: string) => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);

  if (field === 'Country') {
    await checkoutPage.selectCountry(checkoutData.deliveryDetails.country);
  } else if (field === 'Standard delivery') {
    await checkoutPage.selectStandardDelivery();
  } else if (field === 'Credit or debit card' || field === 'Credit / debit card') {
    await checkoutPage.selectCardPayment();
  } else {
    throw new Error('Invalid selection: ' + field);
  }
});


When('User enters "Card number" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterCardNumber(checkoutData.paymentDetails.cardNumber);
});

When('User enters "Expiry date" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterExpiryDate(checkoutData.paymentDetails.expiryDate);
});

When('User enters "CVV" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.enterCVV(checkoutData.paymentDetails.cvv);
});

When('User enters "Name on card" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  const fullName = await checkoutPage.fullNameInput.inputValue();
  await checkoutPage.enterCardHolderName(fullName);
});

When('User accepts terms of sale in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.acceptTerms();
});

When('User clicks on "Place order" button in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.clickPlaceOrder();
});

Then('Verify "Order confirmed" message is displayed in MediShop Order Confirmation page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await expect(currentWorld.page).toHaveURL(/order-confirmation\.html/);
  await expect(checkoutPage.orderConfirmationMessage).toBeVisible();
  await expect(checkoutPage.orderConfirmationMessage).toHaveText(checkoutData.expectedMessages.orderConfirmation);
  console.log('Validation Message: ' + await checkoutPage.orderConfirmationMessage.innerText());
});

When('User clicks on "Orders" in MediShop Order Confirmation page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await expect(currentWorld.page).toHaveURL(/order-confirmation\.html/);
  const url = new URL(currentWorld.page.url());
  currentWorld.orderId = url.searchParams.get('id') || '';
  expect(currentWorld.orderId).not.toBe('');
  console.log('Generated Order ID: ' + currentWorld.orderId);
  await checkoutPage.clickOrders();
  await expect(currentWorld.page).toHaveURL(/orders\.html/);
});

Then('Verify latest placed order is displayed in MediShop Orders page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await expect(checkoutPage.orderIds.first()).toBeVisible();
  await expect(checkoutPage.orderIds.first()).toHaveText('Order #' + currentWorld.orderId, { ignoreCase: true });
  console.log('Latest Order ID: ' + await checkoutPage.orderIds.first().innerText());
});

Then('Verify latest placed order status in MediShop Orders page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.searchOrder(currentWorld.orderId);
  await expect(checkoutPage.orderIds).toHaveCount(1);
  await expect(checkoutPage.orderIds.first()).toHaveText('Order #' + currentWorld.orderId, { ignoreCase: true });
  await expect(checkoutPage.processingStatus).toBeVisible();
  await expect(checkoutPage.processingStatus).toHaveText(checkoutData.expectedMessages.orderStatus, { ignoreCase: true });
  console.log('Order Status: ' + await checkoutPage.processingStatus.innerText());
});

When('User clicks on "Orders" in MediShop Checkout page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.clickOrders();
  await expect(currentWorld.page).toHaveURL(/orders\.html/);
});

When('User enters invalid Order ID in "Search orders" in MediShop Orders page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await checkoutPage.searchOrder(checkoutData.invalidOrder.orderId);
});

Then('Verify "No orders found" message is displayed in MediShop Orders page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await expect(checkoutPage.noOrdersFoundMessage).toBeVisible();
  await expect(checkoutPage.noOrdersFoundMessage).toHaveText(checkoutData.expectedMessages.noOrdersFound);
  console.log('Validation Message: ' + await checkoutPage.noOrdersFoundMessage.innerText());
});

Then('Verify "No orders match" message is displayed in MediShop Orders page', async () => {
  const currentWorld = world as CustomWorld;
  const checkoutPage = new CheckoutPage(currentWorld.page);
  await expect(checkoutPage.noOrdersMatchMessage).toBeVisible();
  await expect(checkoutPage.noOrdersMatchMessage).toHaveText(checkoutData.expectedMessages.noOrdersMatch);
  console.log('Validation Message: ' + await checkoutPage.noOrdersMatchMessage.innerText());
});
