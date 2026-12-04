
Feature: MediShop Products Functionality

  Background:
    Given User is on MediShop Login page
    And User selects "validLogin" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    And User clicks on "Shop" in MediShop Home page

  
@positive
Scenario Outline: Verify products displayed for different categories
  When User selects "<category>" category in MediShop Products page
  Then Verify "<category>" products are displayed in MediShop Products page

  Examples:
    | category   |
    | fever      |
    | coldCough  |
    | painRelief |
    | allergy    |
    | diabetes   |


  @negative
  Scenario: Verify search with invalid product name
    When User searches for invalid product in MediShop Products page
    Then Verify no matching products are displayed in MediShop Products page

@positive
Scenario Outline: Verify products sorting in MediShop Products page
  When User selects "<sorting>" sorting option in MediShop Products page
  Then Verify "<sorting>" sorting option is selected in MediShop Products page

  Examples:
    | sorting        |
    | priceLowToHigh |
    | priceHighToLow |

