# Amber Rama — Group 04

## 1. My Part

I handled ownership validation testing and regression testing for Issue #121. I created tests showing that a signed-in owner can remove their own report while a non-owner receives a 403 error when trying to remove another user’s report.

Issue: [Issue #121](https://github.com/adaammo/lost_found-cs250/issues/121)

## 2. My Code

- [Amber final branch](https://github.com/adaammo/lost_found-cs250/tree/amber-final)
- [Pull request #133](https://github.com/adaammo/lost_found-cs250/pull/133)

## 3. My Tests

Test file: [test_amber_ownership.py](../../api/tests/test_amber_ownership.py)

- Acceptance criterion 1: A signed-in user can remove their own report.
- Acceptance criterion 2: A user cannot remove another user’s report.

Before tests:

![Before tests](screenshots/amber_rama_test_before.png)

After tests:

![After tests](screenshots/amber_rama_test_after.png)

## 4. Full Suite

![Full test suite](screenshots/amber_rama_full_suite.png)

The full backend test suite passed with no test failures. The only messages were two existing deprecation warnings from dependencies.

## 5. My Risk

- AR-01: The trigger did not fire. The non-owner test returned 403, so unauthorized deletion was prevented. I closed the risk after verifying both owner and non-owner behavior. Final status: Closed.
- AR-02: The trigger fired because component integration was delayed. The team merged the remaining work, added ownership tests, and ran the full suite. Final status: Became an issue.

## 6. AI Disclosure

ChatGPT helped me organize the final deliverable, troubleshoot the local test environment, and draft the ownership tests. I reviewed the code, edited it, ran the tests, and verified the results myself.
