# Task 4: Selenium Web Automation

## 1. Automated test cases

We automated three test cases from Task 1 using Selenium WebDriver with JavaScript in Google Chrome. The script is `selenium/tests.js`. It is run with `npm test` while the app is running, and the account from TC-01 must already exist.

| Test case | What the script does | Type | Result |
|---|---|---|---|
| TC-02 | Registers with `student@example` and checks the error message | Negative | Pass |
| TC-08 | Logs in with a wrong password and checks the error message | Negative | Pass |
| TC-09 | Logs in with correct details and checks the dashboard greeting | Positive | Pass |

## 2. What the script shows

| Requirement | How the script does it |
|---|---|
| Browser navigation and element interaction | Opens pages with `driver.get`, types into fields with `sendKeys` and clicks buttons |
| Positive and negative testing | TC-09 is positive, while TC-02 and TC-08 are negative |
| Verification of expected results | `assert` checks the messages, page address and greeting |
| Waits | Uses `driver.wait` to wait up to 10 seconds for pages and elements, with no fixed delays |
| Logging and screenshots | Saves a log file and a screenshot after each test in `selenium/results` |

## 3. Execution log

```text
CampusFlow Selenium tests - 11/29/2026, 10:07:39 PM
PASS  TC-02  Register with an invalid email (negative)
PASS  TC-08  Log in with a wrong password (negative)
PASS  TC-09  Log in with correct details (positive)
Total: 3, Passed: 3, Failed: 0
```

## 4. Screenshots

![TC-02: invalid email is rejected](../selenium/results/TC-02.png)

![TC-08: wrong password is rejected](../selenium/results/TC-08.png)

![TC-09: successful login](../selenium/results/TC-09.png)
