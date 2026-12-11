Utsav Ray
Risk 1 - Incorrect Report Deletion
Given that the inherited application accepts duplicate item reports as documented in Issue #93, then there is concern that the backend removal functionality could delete the wrong report if reports are not identified uniquely.

•	Category: Technical
•	Probability: 0.5
•	 Impact: 2 (Critical)
•	Cost: 3 days
•	 Exposure: 0.5 x 3 = 1.5 days

Risk 2 - Incomplete Report Removal
Given that the backend removal feature must update the application's stored report data, then there is concern that an incomplete removal operation could cause deleted reports to reappear after refreshing the application.

•	Category: Technical
•	Probability: 0.4
•	Impact: 2 (Critical)
•	Cost: 3 days
•	Exposure: 0.4 x 3 = 1.2 days

Proposed RMMM Plan - Risk 1

•	Owner: Utsav Ray
•	Response: Mitigate
•	Mitigation: Use unique report identifiers when removing reports and test deletion with multiple reports containing identical information.
•	Monitoring: Check whether deleting one report affects another report with identical information.
•	Management: Prevent the affected changes from merging, correct the deletion logic, and repeat the removal tests.
•	Status: Open

Proposed RMMM Plan - Risk 2

•	Owner: Utsav Ray
•	 Response: Mitigate
•	Mitigation: Review the existing report storage logic and verify that removed reports remain deleted after refreshing or restarting the application.
•	Monitoring: Check whether a successfully removed report reappears after refreshing the application.
•	Management: Correct the backend removal and persistence logic and repeat the tests before merging.
•	Status: Open

AI Disclosure

I used ChatGPT to assist with drafting CTC statements and estimating risk exposure. I edited and reviewed the risk assessment and RMMM plans.
