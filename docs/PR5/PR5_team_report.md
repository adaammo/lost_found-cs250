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

The top three risks and their explanations will be finalized after all team members submit their individual risks and the team establishes the cutoff.

## 3. Change Control

Any proposed change outside the agreed feature scope must be documented in a GitHub Issue before implementation. The team will estimate the cost in days and evaluate how the change affects existing functionality, testing, and the deadline. The team will then decide whether to approve, reject, or postpone the change. If a change is approved, the feature scope, build plan, and risk register will be updated accordingly.

## 4. Board Snapshot

![PR5 Project Board](screenshots/board.png)

## 5. Build Plan

The team will implement the map pin removal feature between December 3 and December 10. Each component will have a separate GitHub Issue with an assigned owner.

| Team Member | Responsibility | Completion Criteria | Target Date |
|---|---|---|---|
| Javier Rivera | Implement the removal button in the existing map interface. | The removal button appears only on reports belonging to the signed-in user. | Dec 7 |
| Utsav Ray | Implement the backend functionality for removing a selected report. | A successfully removed report no longer appears on the map, including after refreshing the page. | Dec 7 |
| Amber Rama | Implement report ownership validation and perform regression testing. | Owners can remove their own reports, non-owners are denied, and existing report functionality continues to work. | Dec 8 |
| Trystan McCutcheon | Implement error handling for unsuccessful removal attempts. | Users receive an appropriate error message when removal fails. | Dec 8 |

On December 9, the team will integrate all components, review the acceptance criteria, and run final tests. Any remaining defects will be addressed before the December 10 deadline at 2:00 PM.

Each member will work on their own branch and submit a pull request for teammate review before merging into main.

The proposed responsibilities and internal deadlines are subject to team confirmation.
