Feature: login Verification with invalid credentials
  Scenario Outline: Invalid Credential Login 
    Given User is on the login page
    When User logs in with invalid credentials "<Username>" and "<Password>"
    Then Verify Error with text "Epic sadface: Username and password do not match any user in this service" is displayed

    Examples:
        | Username | Password |
        | standarduser | secret_sauce |
        | standard_user | standarduser |
        | standard | standard |
