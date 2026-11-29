# Task 8: Final Testing Summary

## 1. Techniques applied and outcomes

| Testing | What was done | Outcome |
|---|---|---|
| Black-box | 12 test cases using equivalence partitioning, boundary value analysis, decision table, state transition, scenario-based testing and error guessing | 10 passed, 2 failed |
| White-box | Control flow graph of `dueLabel` and 8 test cases for its independent paths | Cyclomatic complexity of 8 |
| Selenium | 3 automated test cases, both positive and negative | 3 passed |
| Postman | 6 API requests, including a negative case, with 12 checks | All 12 passed |
| JMeter, 5 users | Load test of `POST /login` | 258 ms average, 15.0 requests per second, 0% errors |
| JMeter, 20 users | Load test of `POST /login` | 482 ms average, 33.8 requests per second, 0% errors |

## 2. Defects

| Defect | Description | Effect |
|---|---|---|
| DEF-01 | The password hint says "1 more characters needed" | Minor wording mistake |
| DEF-02 | Login works with only the first 36 characters of a 40 character password made of `é` | More serious, because part of the password is ignored |

## 3. Overall assessment

The main features of CampusFlow worked as expected. Apart from the two defects above, registration, login, task management, search and sorting behaved correctly in our tests, and the API returned the expected status codes. The login endpoint handled 20 concurrent users without errors, although its average response time almost doubled compared with 5 users.

We recommend fixing DEF-02 first, for example by limiting the password length in bytes instead of characters, and then correcting the hint for DEF-01. Our testing was limited to a local setup, the Chrome browser and a load test of one endpoint. Overall, the application is of good quality for a small student project, but DEF-02 should be fixed.
