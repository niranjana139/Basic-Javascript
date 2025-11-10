Feature: E2E Checkout Flow
  @EndtoEnd
  Scenario: Successful checkout and order confirmation
    Given User is on the login page
    When User logs in with valid credentials
    And User selects a product and moves to cart
    And User proceeds to checkout with personal details
    Then User should see the order confirmation message
