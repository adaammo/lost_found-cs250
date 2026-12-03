# Team 04 - PR5 Risk Register and Feature Proposal

## Team Members

- Amber Rama
- Javier Rivera
- Trystan McCutcheon
- Utsav Ray

## 1. Feature Scope

### Feature Name

Allow Report Owners to Remove Their Own Map Pins

### User Story

As a user, I want to remove my own map pins, so that outdated or unnecessary reports no longer appear on the map.

### Acceptance Criteria

1. A signed-in user can successfully remove a map pin belonging to their own report.
2. A user cannot remove a map pin belonging to another user.
3. A removed report no longer appears on the map after refreshing the page.
4. Removing one report does not remove or affect other reports on the map.
5. Report owners can remove their own map pins regardless of whether the item is marked as lost or found.

### In Scope

- Adding a removal button for reports owned by the signed-in user.
- Validating report ownership before allowing removal.
- Removing the selected report and its associated map pin.
- Testing successful and unauthorized removal attempts.
- Regression testing existing report and map functionality.

### Out of Scope

- Allowing users to remove reports belonging to other users.
- Adding administrator or moderator removal permissions.
- Adding report recovery or undo functionality.
- Redesigning the map or reporting interface.
- Adding unrelated features.

### PR4 Feature Issue

[Issue #99 - Final Feature: Allow Report Owners to Remove Their Own Map Pins](https://github.com/adaammo/lost_found-cs250/issues/99)

## 2. Top Risks

The complete risk register is available in [risk_register.md](risk_register.md).

1. **AR-02 - Delayed Feature Integration (1.8 days):** This risk ranks highest because delays in completing and merging individual components could leave insufficient time for integration and regression testing before the final deadline.

2. **AR-01 - Incorrect Report Ownership Validation (1.5 days):** Incorrect ownership validation could allow users to remove reports belonging to other users, violating a primary acceptance criterion and compromising report security.

3. **UR-01 - Incorrect Report Deletion (1.5 days):** Duplicate reports could cause the backend removal functionality to delete the wrong report if unique report identifiers are not used. This directly threatens the accuracy and reliability of the feature.

TM-03 (Team Scheduling) is also tied at 1.5 days of exposure. The cutoff includes all four risks with an exposure of 1.5 days or higher to avoid separating equally ranked risks. Each of these risks has a named owner and an RMMM plan prepared by its owner.

Risks are ranked by exposure, calculated by multiplying probability by estimated cost in days. Risks below the cutoff will continue to be monitored throughout development.

## 3. Change Control

Any proposed change outside the agreed feature scope must be documented in a GitHub Issue before implementation. The team will estimate the cost in days and evaluate how the change affects existing functionality, testing, and the deadline. The team will then decide whether to approve, reject, or postpone the change. If a change is approved, the feature scope, build plan, and risk register will be updated accordingly.

## 4. Board Snapshot

![PR5 Project Board](screenshots/board.png)

## 5. Build Plan

The team will implement the map pin removal feature between December 3 and December 10. Each component is tracked through a separate GitHub Issue.

| Team Member | Responsibility | Completion Criteria | Target Date | GitHub Issue |
|---|---|---|---|---|
| Javier Rivera | Implement the removal button in the existing map interface. | The removal button appears only on reports belonging to the signed-in user. | Dec 7 | [#122](https://github.com/adaammo/lost_found-cs250/issues/122) |
| Utsav Ray | Implement the backend functionality for removing a selected report. | A successfully removed report no longer appears on the map, including after refreshing the page. | Dec 7 | [#123](https://github.com/adaammo/lost_found-cs250/issues/123) |
| Amber Rama | Implement report ownership validation and perform regression testing. | Owners can remove their own reports, non-owners are denied, and existing report functionality continues to work. | Dec 8 | [#121](https://github.com/adaammo/lost_found-cs250/issues/121) |
| Trystan McCutcheon | Implement error handling for unsuccessful removal attempts. | Users receive an appropriate error message when removal fails. | Dec 8 | [#124](https://github.com/adaammo/lost_found-cs250/issues/124) |

On December 9, the team plans to integrate all components, review the acceptance criteria, and run final tests. Any remaining defects will be addressed before the December 10 deadline at 2:00 PM.

Each member will work on their own branch and submit a pull request for teammate review before merging into main.

### Repository Access Blocker

Utsav Ray reported that he does not currently have repository write access. His feature responsibility is documented in Issue #123 and the project board, but formal GitHub assignment is pending resolution of his access issue. He provided his individual risk assessment and RMMM plans separately, and both of his risks have been incorporated into the shared risk register.
