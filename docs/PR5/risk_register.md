# PR5 - Team 04 Risk Register

## Feature: Allow Report Owners to Remove Their Own Map Pins

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| AR-02 | Given that our team will work on separate parts of the feature and has until December 10 to complete it, then there is concern that delays in completing or merging individual components could leave insufficient time for integration and regression testing. | Project | 0.6 | 2 Critical | 3 | 1.8 | Mitigate | A required feature component remains unfinished or unmerged by December 8. | Amber Rama | Open |
| AR-01 | Given that our inherited application allows users to create and view item reports but does not currently allow users to remove their own map pins, then there is concern that incorrect ownership validation in the new feature could allow a user to remove another user's report. | Technical | 0.5 | 2 Critical | 3 | 1.5 | Mitigate | A non-owner successfully removes another user's report during testing. | Amber Rama | Open |
| TM-03 | Given that the team is composed of full-time students with part-time jobs, then there is concern that meeting outside of class would not occur. | Project | 0.5 | 3 Marginal | 3 | 1.5 | Avoid | Last-minute deadlines and unclear responses indicate scheduling issues. | Trystan McCutcheon | Open |
| UR-01 | Given that the inherited application accepts duplicate item reports as documented in Issue #93, then there is concern that the backend removal functionality could delete the wrong report if reports are not identified uniquely. | Technical | 0.5 | 2 Critical | 3 | 1.5 | Mitigate | Deleting one report affects another report with identical information. | Utsav Ray | Open |
| **CUTOFF** | **Risks above this line require full RMMM plans.** | - | - | - | - | - | - | - | - | - |
| TM-04 | Given that our inherited project does not allow for removing pins, then there is concern that a larger user base could experience a cluttered map that makes the application difficult to use. | Business | 0.7 | 2 Critical | 2 | 1.4 | Avoid | More than three pins appear within the same high-traffic area. | Trystan McCutcheon | Open |
| JR-02 | Given that the map pin removal feature modifies existing map interactions, then there is concern that removing reports could unintentionally affect existing map functionality and create regressions. | Technical | 0.4 | 2 Critical | 3 | 1.2 | Mitigate | Existing report or map functionality fails after removal functionality is introduced. | Javier Rivera | Open |
| UR-02 | Given that the backend removal feature must update the application's stored report data, then there is concern that an incomplete removal operation could cause deleted reports to reappear after refreshing the application. | Technical | 0.4 | 2 Critical | 3 | 1.2 | Mitigate | A successfully removed report reappears after refreshing the application. | Utsav Ray | Open |
| JR-01 | Given that report ownership information is inherited from another team's implementation, then there is concern that the remove button may be displayed to users who do not own the selected report. | Technical | 0.5 | 2 Critical | 2 | 1.0 | Mitigate | A non-owner can view or interact with report-removal controls. | Javier Rivera | Open |

## Cutoff Justification

The cutoff is placed below the four risks with the highest exposure. These risks threaten the development schedule, report ownership security, team coordination, and report deletion accuracy. The cutoff includes all risks with an exposure of 1.5 days or higher to avoid separating equally ranked risks. Risks below the cutoff will continue to be monitored throughout development.

## Submission Note

This register includes eight risks contributed by all four team members. Utsav Ray provided his individual risk assessment and RMMM plans separately due to his repository access issue.
