# Amber Rama

## Risk 1 - Incorrect Report Ownership Validation

Given that our inherited application allows users to create and view item reports but does not currently allow users to remove their own map pins, then there is concern that incorrect ownership validation in the new feature could allow a user to remove another user's report.

- Category: Technical
- Probability: 0.5
- Impact: 2 (Critical)
- Cost: 3 days
- Exposure: 0.5 x 3 = 1.5 days

## Risk 2 - Delayed Feature Integration

Given that our team will work on separate parts of the feature and has until December 10 to complete it, then there is concern that delays in completing or merging individual components could leave insufficient time for integration and regression testing.

- Category: Project
- Probability: 0.6
- Impact: 2 (Critical)
- Cost: 3 days
- Exposure: 0.6 x 3 = 1.8 days

## Proposed RMMM Plan - Risk 1

- Owner: Amber Rama
- Response: Mitigate
- Mitigation: Review the existing report ownership logic and test the removal feature using two different user accounts before merging the changes.
- Monitoring: Check whether a non-owner can successfully remove a report belonging to another user during testing.
- Management: If unauthorized removal occurs, block the affected changes from being released, correct the ownership validation, and rerun the owner and non-owner test cases.
- Status: Open

## Proposed RMMM Plan - Risk 2

- Owner: Amber Rama (proposed)
- Response: Mitigate
- Mitigation: Coordinate feature tasks through GitHub Issues and encourage early pull requests so components can be reviewed and tested before the deadline.
- Monitoring: Check whether any required feature component remains unfinished or unmerged by December 8.
- Management: If a component is delayed, coordinate with teammates to redistribute remaining work and prioritize the agreed acceptance criteria before running the final tests.
- Status: Open

## AI Disclosure

I used ChatGPT to help organize my CTC statements and structure my risk sizing, the final product was edited and reviewed by me.
