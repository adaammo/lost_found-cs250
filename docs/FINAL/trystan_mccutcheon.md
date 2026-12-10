### Trystan Julian McCutcheon, Team #4

### 1. My Part:

Created the back-end for removing pins with functions delete-items and router to check if user is logged in. Created Supabase query to allow dashboard to delete selected user data. (Issue #123: https://github.com/adaammo/lost_found-cs250/issues/123 and #124: https://github.com/adaammo/lost_found-cs250/issues/124)

### 2. My Code:
https://github.com/adaammo/lost_found-cs250/pull/132

### 3. My Tests:
[api\tests\test_delete_item.py](../../api/tests/test_delete_item.py)

| Test | Acceptance Criterion |
|---|---|
| `test_owner_can_delete_own_item` | A signed in user can successfully remove a map pin belonging to their own report. |
| `test_non_owner_cannot_delete_item` | A user cannot remove a map pin belonging to another user. |

Ran cmd line to also delete an item using ID numbers and user ID on my own item without any front-end or test-code.

![Tests before](screenshots/trystan_mccutcheon_test_before.png)
![Test After](screenshots/trystan_mccutcheon_test_after.png)

### 4: Full Suite:
[Full Suite](screenshots/trystan_mccutcheon_full_suite.png)
No failing tests.

### 5: My Risks:
Risk ID - TM-04: cluttered pins with a larger user base
Did the trigger fire: No, not enough pins yet with no real user base
What I did: Implemented the back-end to remove pins so map can be cleared up
Final Status: Watching (users may forget to remove their pins)

### 6: AI Disclosure:
Claude (Chat), cleared up unfamiliar SQL for supabase and with the test case