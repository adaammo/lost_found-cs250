# PR5 - Team 04 Risk Register

## Feature: Allow Report Owners to Remove Their Own Map Pins

| ID | Risk (CTC) | Category | P | Impact | Cost (days) | Exposure | Response | Trigger | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| AR-02 | Given that our team will work on separate parts of the feature and has until December 10 to complete it, then there is concern that delays in completing or merging individual components could leave insufficient time for integration and regression testing. | Project | 0.6 | 2 Critical | 3 | 1.8 | Mitigate | A required feature component remains unfinished or unmerged by December 8. | Amber Rama (proposed) | Open |
| AR-01 | Given that our inherited application allows users to create and view item reports but does not currently allow users to remove their own map pins, then there is concern that incorrect ownership validation in the new feature could allow a user to remove another user's report. | Technical | 0.5 | 2 Critical | 3 | 1.5 | Mitigate | A non-owner successfully removes another user's report during testing. | Amber Rama (proposed) | Open |
| JR-02 | Given that the map pin removal feature modifies existing map interactions, then there is concern that removing reports could unintentionally affect existing map functionality and create regressions. | Technical | 0.4 | 2 Critical | 3 | 1.2 | Mitigate | Existing report or map functionality fails after removal functionality is introduced. | Javier Rivera (proposed) | Open |
| TM-03 | Given that the team is composed of full-time students with part-time jobs there is a concern that meeting outside of class would not occur. | Business | 0.5 | 3 Marginal | 3 | 1.5 | Avoid | No meeting within a PR sprint. | Trystan McCutcheon (proposed) | Open |
| TM-04 | Given that our inherited project does not allow for removing pins there is a concern that a larger user-base can experience a cluttered map rendering the systems unusable. | Project | 0.7 | 2 Critical | 3 | 1.4 | Avoid | A pin is placed in a high traffic area with more than 3 pins within a +-0.1 longitutde and latitude| Trystan McCutcheon (proposed) | Open |


## Cutoff

The cutoff will be placed below the top 3 to 5 risks after all individual risks have been added, sorted by exposure, and reviewed by the team.

