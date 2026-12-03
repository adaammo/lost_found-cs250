# Javier Rivera

## Risk 1 - Unauthorized Removal Button Display

Given that report ownership information is inherited from another team's implementation, then there is concern that the remove button may be displayed to users who do not own the selected report.

- Category: Technical
- Probability: 0.5
- Impact: 2 (Critical)
- Cost: 2 days
- Exposure: 0.5 x 2 = 1.0 days

## Risk 2 - Map Pin Removal Regression

Given that the map pin removal feature modifies existing map interactions, then there is concern that removing reports could unintentionally affect existing map functionality and create regressions.

- Category: Technical
- Probability: 0.4
- Impact: 2 (Critical)
- Cost: 3 days
- Exposure: 0.4 x 3 = 1.2 days

## Proposed RMMM Plan - Risk 1

- Owner: Javier Rivera (proposed)
- Response: Mitigate
- Mitigation: Verify report ownership before displaying the remove button and test ownership validation using multiple user accounts before merging the feature.
- Monitoring: Check whether users who do not own a report can view or interact with report-removal controls during testing.
- Management: If unauthorized removal is detected, disable the removal functionality, correct ownership validation logic, and rerun ownership test cases.
- Status: Open

## Proposed RMMM Plan - Risk 2

- Owner: Javier Rivera (proposed)
- Response: Mitigate
- Mitigation: Perform regression testing on report creation, map display, and report viewing after implementing removal functionality.
- Monitoring: Check whether existing map functionality or report display behavior changes after deletion features are introduced.
- Management: If regressions are detected, isolate the affected functionality, revert the problematic changes if necessary, and correct the implementation before merging.
- Status: Open

## AI Disclosure

I used Ai to help me with organizing the format my CTC statements and structure my risk sizing and RMMM plans. The final submission was reviewed and edited by me.