# Javier Rivera - Team 04

## 1. My Part

I implemented the front-end ownership validation and user-interface portion of the Remove Report feature. The Remove Report button is displayed only when the currently logged-in user owns the selected report, preventing other users from accessing report removal functionality.

Issue Link:
#122

---

## 2. My Code

Merged Pull Request(s):

- [Insert PR Link Here]

Feature Issue:

- #122

Modified Files:

- src/ui/CampusMap.tsx
- src/lib/fastapiClient.ts

---

## 3. My Tests

### Test 1

Acceptance Criterion:

> Report owners can access report-removal functionality.

Result:

✅ Pass

Before Screenshot:

![Before Test](screenshots/javier_rivera_test_before.png)

After Screenshot:

![After Test](screenshots/javier_rivera_test_after.png)

Explanation:

A report owned by the currently logged-in user displayed the Remove Report button successfully.

---

### Test 2

Acceptance Criterion:

> Users cannot access report-removal controls for reports they do not own.

Result:

✅ Pass

Evidence:

A report owned by another user did not display the Remove Report button.

Explanation:

Ownership validation correctly restricted the visibility of the control.

---

## 4. Full Suite

Full Test Suite Screenshot:

![Full Test Suite](screenshots/javier_rivera_full_suite.png)

Remaining Failures:

- None known at the time of testing.

---

## 5. My Risk

Risk ID:

JR-01

Did the Trigger Fire?

No.

What I Did:

Implemented ownership validation by comparing the report owner identifier with the currently authenticated user's identifier before rendering the Remove Report button.

Final Status:

Watching

Closed

---

## 6. AI Disclosure

ChatGPT was used to help review React component structure, analyze logic, discuss testing approaches, and verify assignment requirements. All code modifications, testing, screenshots, commits, and project decisions were completed and reviewed by me.