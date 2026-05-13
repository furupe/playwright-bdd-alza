Feature: Alza phone order

  Scenario: User buys top rated phone

    Given user navigates to Alza homepage

    When user searches for "phone"

    And user opens Top Rated tab

    And user selects product "iPhone 15 256GB Black"

    Then selected product should be visible