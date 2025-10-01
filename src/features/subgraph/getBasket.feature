Feature: Validate Get Basket Subgraph

Scenario: Verify basket with valid tenant and basketId
    Given user set the endpoint
    When user set the header
    And user set the bearer token
    And user set the query and variable
    And user send the request
    Then verify user gets the response as 200