
Feature: MediShop Login Functionality

  Background:
    Given User is on MediShop Login page

  @positive
  Scenario: Verify login with valid credentials
    Given User selects "validLogin" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    Then Verify user is logged in successfully

  @negative
  Scenario: Verify login with invalid Email
    Given User selects "invalidEmail" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    Then Verify login error message is displayed in MediShop Login page

  @negative
  Scenario: Verify login with invalid Password
    Given User selects "invalidPassword" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    Then Verify login error message is displayed in MediShop Login page


  @negative
  Scenario: Verify login with invalid Email and Password
    Given User selects "invalidCredentials" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    Then Verify login error message is displayed in MediShop Login page

  @negative
  Scenario: Verify login with empty email and valid password
    Given User selects "emptyEmail" in MediShop Login page
    When User enters "Email" in MediShop Login page
    And User enters "Password" in MediShop Login page
    And User clicks on "Sign in" button in MediShop Login page
    Then Verify "Email" field validation is displayed in MediShop Login page



