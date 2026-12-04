
@checkout
Feature: MediShop Checkout and Order Functionality

  Background:
    Given User is on MediShop Login page
    And User selects "validLogin" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    And User clicks on "Shop" in MediShop Home page
    And User adds "vitaminC" to Cart in MediShop Products page
    And User adds "dolo" to Cart in MediShop Products page
    And User clicks on "Cart" icon in MediShop Products page
    And User clicks on "Secure checkout" button in MediShop Cart page

  @positive
  Scenario: Verify successful order confirmation
    When User enters "Full name" in MediShop Checkout page
    And User enters "Mobile number" in MediShop Checkout page
    And User enters "Address" in MediShop Checkout page
    And User enters "City" in MediShop Checkout page
    And User enters "State" in MediShop Checkout page
    And User enters "Pincode" in MediShop Checkout page
    And User selects "Country" in MediShop Checkout page
    And User selects "Standard delivery" in MediShop Checkout page
    And User selects "Credit or debit card" in MediShop Checkout page
    And User enters "Card number" in MediShop Checkout page
    And User enters "Expiry date" in MediShop Checkout page
    And User enters "CVV" in MediShop Checkout page
    And User enters "Name on card" in MediShop Checkout page
    And User accepts terms of sale in MediShop Checkout page
    And User clicks on "Place order" button in MediShop Checkout page
    Then Verify "Order confirmed" message is displayed in MediShop Order Confirmation page

  @positive
  Scenario: Verify latest placed order status
    When User enters "Full name" in MediShop Checkout page
    And User enters "Mobile number" in MediShop Checkout page
    And User enters "Address" in MediShop Checkout page
    And User enters "City" in MediShop Checkout page
    And User enters "State" in MediShop Checkout page
    And User enters "Pincode" in MediShop Checkout page
    And User selects "Country" in MediShop Checkout page
    And User selects "Standard delivery" in MediShop Checkout page
    And User selects "Credit / debit card" in MediShop Checkout page
    And User enters "Card number" in MediShop Checkout page
    And User enters "Expiry date" in MediShop Checkout page
    And User enters "CVV" in MediShop Checkout page
    And User enters "Name on card" in MediShop Checkout page
    And User accepts terms of sale in MediShop Checkout page
    And User clicks on "Place order" button in MediShop Checkout page
    And User clicks on "Orders" in MediShop Order Confirmation page
    Then Verify latest placed order is displayed in MediShop Orders page
    And Verify latest placed order status in MediShop Orders page

  @negative
  Scenario: Verify search with invalid Order ID
    When User clicks on "Orders" in MediShop Checkout page
    And User enters invalid Order ID in "Search orders" in MediShop Orders page
    Then Verify "No orders found" message is displayed in MediShop Orders page
    And Verify "No orders match" message is displayed in MediShop Orders page
