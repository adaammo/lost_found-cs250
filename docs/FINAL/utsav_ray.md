# Utsav Ray - Final Deliverable
Feature: Allow Report Owners to Remove Their Own Map Pins
My part: Issue #123, backend functionality for removing a selected report

## 1. What I Did
- Branch: rayutsav-patch-1
- Pull request: [Pull Request #139](https://github.com/adaammo/lost_found-cs250/pull/139)
-Status: MERGED 
-Reviewed by: Trystan McCutcheon

The backend delete route (`DELETE /api/items/{item_id}`) and the `ItemsService.delete_item` function were implemented by Trystan McCutcheon and were already in main when I started testing. I did not change that code. My contribution is the automated test suite for it (`api/tests/test_delete_item_utsav_ray.py`), checking my two risks against his implementation, and the risk register update.

How his code works, as I verified it: the route requires a signed-in user. The service deletes the row only where both the id and the owner_id match, and returns 403 if nothing was removed (the item does not exist or is not the requester's).

## 2. Tests

All tests are in `api/tests/test_delete_item_utsav_ray.py`. Each one names the PR5 acceptance criterion it checks.

| Test | PR5 acceptance criterion |
|---|---|
| `test_owner_can_delete_own_item` | AC1: a signed-in user can remove their own pin |
| `test_non_owner_cannot_delete_someone_elses_item` | AC2: a user cannot remove another user's pin |
| `test_deleted_item_no_longer_returned_by_get_items` | AC3: a removed report is gone after refreshing |
| `test_deleting_one_item_does_not_delete_identical_duplicate` | AC4: removing one report does not affect others |

Four more tests cover a missing item (403), no token (401), a database error (500), and a delete that removes nothing (403, never a success).

- Before: I temporarily removed the delete route from the router and ran my test file. All 8 of my tests failed, including the 4 acceptance tests (the route returned 404). 
-Screenshot: ![Test Before](screenshots/utsav_ray_test_before.png)

- After: with the route restored, all 24 tests pass (my 8 plus the 16 already in main). 
-Screenshot:  ![Test After](screenshots/utsav_ray_test_after.png)
## 3. Full Test Suite
-Screenshot:  ![Full Test Suite](screenshots/utsav_ray_full_suite.png)
After my PR (#139)  merged, I ran the full suite on main: 24 passed, 0 failed.
Regressions found: None

## 4. Risk Close-Out

My risks are in `docs/PR5/risk_register.md` as UR-01 and UR-02.

**UR-01 Incorrect Report Deletion: Closed.**
The trigger was deleting one report affecting another report with identical information. It did not fire. The delete matches on the report's unique id plus the owner id. `test_deleting_one_item_does_not_delete_identical_duplicate` creates two reports with the same name and description, deletes one, and confirms the other is still there.

**UR-02 Incomplete Report Removal: Watching.**
The trigger was a removed report reappearing after a refresh. It did not fire in automated testing. `test_deleted_item_no_longer_returned_by_get_items` deletes a report and then calls `GET /api/items` to confirm it is gone, and the service returns an error instead of success when no row was removed. The automated tests use a fake database, so I am watching this until it is confirmed on the real Supabase database.

## 5. AI Disclosure
Claude helped me in organizing and formatting my final md report, fixing and troubleshooting my local test environment and draft the automated tests. I went through the tests, ran them myself, and verified the credibility myself. 
