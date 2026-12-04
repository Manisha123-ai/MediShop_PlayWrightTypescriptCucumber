
import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly fullNameInput: Locator;
  readonly mobileNumberInput: Locator;
  readonly addressInput: Locator;
  readonly orderIds: Locator;
  readonly processingStatus: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly pincodeInput: Locator;
  readonly countryDropdown: Locator;
  readonly standardDeliveryRadio: Locator;
  readonly cardPaymentRadio: Locator;
  readonly cardNumberInput: Locator;
  readonly expiryDateInput: Locator;
  readonly cvvInput: Locator;
  readonly cardHolderNameInput: Locator;
  readonly termsCheckbox: Locator;
  readonly placeOrderButton: Locator;
  readonly orderConfirmationMessage: Locator;
  readonly ordersLink: Locator;
  readonly searchOrdersInput: Locator;
  readonly noOrdersFoundMessage: Locator;
  readonly noOrdersMatchMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameInput = page.getByLabel('Full name', { exact: true });
    this.orderIds = page.getByText(/^Order #MS-/i);
    this.processingStatus = page.getByText('Processing', { exact: true }).last();
    this.mobileNumberInput = page.getByLabel('Mobile number');
    this.addressInput = page.getByLabel('House no., building, street, area');
    this.cityInput = page.getByLabel('City', { exact: true });
    this.stateInput = page.getByLabel('State', { exact: true });
    this.pincodeInput = page.getByLabel('Pincode');
    this.countryDropdown = page.getByLabel('Country');
    this.standardDeliveryRadio = page.getByRole('radio', { name: /Standard delivery/i });
    this.cardPaymentRadio = page.getByRole('radio', { name: /Credit \/ debit card/i });
    this.cardNumberInput = page.getByLabel('Card number');
    this.expiryDateInput = page.getByLabel('Expiry date');
    this.cvvInput = page.getByLabel('CVV');
  
    this.cardHolderNameInput = page.getByLabel('Name on card');
    this.termsCheckbox = page.getByRole('checkbox', { name: /I confirm the prescription details/i });
    this.placeOrderButton = page.getByRole('button', { name: 'Place order', exact: true });
    this.orderConfirmationMessage = page.getByTestId('confirmation_heading');  
    
    this.ordersLink = page.getByRole('link', { name: 'Orders', exact: true });
    this.searchOrdersInput = page.getByLabel('Search orders');
    this.noOrdersFoundMessage = page.getByText('No orders found', { exact: true });
    this.noOrdersMatchMessage = page.getByText('No orders match', { exact: true });
  }

  async enterFullName(fullName: string) {
    await this.fullNameInput.fill(fullName);
  }

  async enterMobileNumber(mobileNumber: string) {
    await this.mobileNumberInput.fill(mobileNumber);
  }

  async enterAddress(address: string) {
    await this.addressInput.fill(address);
  }

  async enterCity(city: string) {
    await this.cityInput.fill(city);
  }

  async enterState(state: string) {
    await this.stateInput.fill(state);
  }

  async enterPincode(pincode: string) {
    await this.pincodeInput.fill(pincode);
  }

  async selectCountry(country: string) {
    await this.countryDropdown.selectOption({ label: country });
  }

  async selectStandardDelivery() {
    await this.standardDeliveryRadio.check();
  }

  async selectCardPayment() {
    await this.cardPaymentRadio.check();
  }

  async enterCardNumber(cardNumber: string) {
    await this.cardNumberInput.fill(cardNumber);
  }

  async enterExpiryDate(expiryDate: string) {
    await this.expiryDateInput.fill(expiryDate);
  }

  async enterCVV(cvv: string) {
    await this.cvvInput.fill(cvv);
  }

  async enterCardHolderName(cardHolderName: string) {
    await this.cardHolderNameInput.fill(cardHolderName);
  }

  async acceptTerms() {
    await this.termsCheckbox.check();
  }

  async clickPlaceOrder() {
    await this.placeOrderButton.click();
  }

  async clickOrders() {
    await this.ordersLink.click();
  }

  async searchOrder(orderId: string) {
    await this.searchOrdersInput.fill(orderId);
  }
}
