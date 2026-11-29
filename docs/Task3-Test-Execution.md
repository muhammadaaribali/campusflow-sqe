# Task 3: Test Execution and Defect Reporting

## 1. Test execution report

We ran the 12 test cases from Task 1 on 29 November 2026 on our local setup, in Google Chrome 158, using a script that controls the browser. **10 test cases passed and 2 failed.**

| Test case | Input / test data | Expected result | Actual result | Status |
|---|---|---|---|---|
| TC-01 | `Test User`, `test.user@example.com`, `Pass1234` | Account is created. Login page opens with the email filled in and a success message. | The account was created. The Login page opened with the email filled in and said "Account created. Log in with your new password." | Pass |
| TC-02 | `Ali`, `student@example`, `Pass1234` | "Please enter a valid email address" appears and no account is created. | "Please enter a valid email address" appeared. No account was created. | Pass |
| TC-03 | `BVA User`, `bva7@example.com`, `Pass123` | Form is not sent and no account is created. Hint says "1 more character needed". | The form was not sent and no account was created. The hint said "1 more characters needed". | Fail |
| TC-04 | `BVA User`, `bva72@example.com`, 72 `a` letters | Account is created and login works. | The account was created and the login worked. | Pass |
| TC-05 | `BVA User`, `bva73@example.com`, 73 `a` letters, sent from `/docs` | Status 422, saying at most 72 characters. No account is created. | Status 422 with "String should have at most 72 characters". No account was created. | Pass |
| TC-06 | `student.example.com`, `Pass1234` | Form is not sent. Browser asks for a valid email. | The form was not sent. The browser said the email address is missing an "@". | Pass |
| TC-07 | `nobody@example.com`, `Pass1234` | "Invalid email or password". User stays on Login page. | "Invalid email or password" was shown and the user stayed on the Login page. | Pass |
| TC-08 | `test.user@example.com`, `WrongPass99` | "Invalid email or password". User stays on Login page. | "Invalid email or password" was shown and the user stayed on the Login page. | Pass |
| TC-09 | `test.user@example.com`, `Pass1234` | Dashboard opens and greets the user as "Test". | The dashboard opened and said "Good evening, Test." | Pass |
| TC-10 | Task `DB Quiz`, steps 1 to 9 | Overdue, Completed, Overdue, Pending, Completed, Pending, Overdue. Kept after Cancel and removed after confirming. | The states appeared in the expected order. The task stayed after Cancel and was removed after confirming. | Pass |
| TC-11 | `Sara`, `scenario.user@example.com`, `Pass1234`, tasks A and B | Tasks are added, search shows only A, A sorts above B and moves to Completed, dashboard is blocked after logout, and tasks remain after logging in again. | Both tasks were added and A showed "Due in 2 days". Search showed only A, and A sorted above B before moving to Completed. After logout, `/dashboard` opened the Login page. After logging in again, A was completed and B pending. | Pass |
| TC-12 | `Unicode User`, `unicode@example.com`, 40 `é`, then login with 36 `é` | Login with 36 characters fails, or the long password is rejected with an explanation. | The 40-character password was accepted. Logging in with only the first 36 characters also worked and opened the dashboard. | Fail |

## 2. Defect reports

### DEF-01: Wrong grammar in the password hint (TC-03)

**Steps to reproduce:** 1) Open the Register page. 2) Type 7 characters in the password field, for example `Pass123`. 3) Read the hint under the field.

**Expected behaviour:** The hint says "1 more character needed".

**Actual behaviour:** The hint says "1 more characters needed".

![DEF-01: password hint with 7 characters](task3-evidence/defect-1.png)

### DEF-02: Login works with only part of the password (TC-12)

**Steps to reproduce:** 1) Register with `unicode@example.com` and a password of 40 `é` characters. 2) On the Login page, enter the same email and only 36 `é` characters. 3) Click **Log in**.

**Expected behaviour:** The login is rejected with "Invalid email or password".

**Actual behaviour:** The login succeeds and the dashboard opens.

![DEF-02, step 2: only 36 characters entered](task3-evidence/defect-2a.png)

![DEF-02, step 3: the dashboard opens](task3-evidence/defect-2b.png)
