
Feature: MediShop Cart Functionality

  Background:
    Given User is on MediShop Login page
    And User selects "validLogin" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    And User clicks on "Shop" in MediShop Home page

  @positive @endToEnd
  Scenario: Verify adding products to Cart and proceeding to Checkout
    When User adds "vitaminC" to Cart in MediShop Products page
    And User adds "dolo" to Cart in MediShop Products page
    And User clicks on "Cart" icon in MediShop Products page
    Then Verify "vitaminC" is displayed in MediShop Cart page
    And Verify "dolo" is displayed in MediShop Cart page
    When User clicks on "Secure checkout" button in MediShop Cart page
    Then Verify MediShop Checkout page is displayed

  @positive
  Scenario: Verify clearing all products from Cart
    When User adds "vitaminC" to Cart in MediShop Products page
    And User adds "dolo" to Cart in MediShop Products page
    And User clicks on "Cart" icon in MediShop Products page
    And User clicks on "Clear cart" button in MediShop Cart page
    Then Verify empty Cart message is displayed in MediShop Cart page

  @negative
  Scenario: Verify applying invalid promo code in Cart
    When User adds "vitaminC" to Cart in MediShop Products page
    And User clicks on "Cart" icon in MediShop Products page
    And User enters "Promo code" in MediShop Cart page
    And User clicks on "Apply" button in MediShop Cart page
    Then Verify promo code error message is displayed in MediShop Cart page
