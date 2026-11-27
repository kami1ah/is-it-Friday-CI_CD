# = Below is a scenario 

 # = Feature: Is it Friday yet?
    # = Everybody wants to know if it is Friday

    # = Scenario: Sunday is not Friday
        # = Given today is Sunday
        # = When I ask whether it is Friday yet
        # = Then I should be told 'Nope'

    # = Scenario: Friday is Friday
        # = Given today is Friday
        # = When I ask whether it is Friday yet
        # = Then I should be told "TGIF"

# = Writing Scenario Outline

Feature: Is it Friday yet?
  Everybody wants to know when it's Friday

  Scenario Outline: Today is or is not Friday
    Given today is "<day>"
    When I ask whether it is Friday yet
    Then I should be told "<answer>"

  Examples:
    | day            | answer |
    | Friday         | TGIF   |
    | Sunday         | Nope   |
    | anything else! | Nope   |