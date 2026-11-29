# Task 1: Test Scenarios and Black-Box Testing

**Course:** SE3002 Software Quality Engineering, Assignment 3

| Group member | Roll number |
|---|---|
| Muhammad Aarib Ali | 24P-3036 |
| Muhammad Shafay Naeem | 24P-3089 |

## 1. Our application

The application we picked is CampusFlow, a small task manager for students. The frontend is made in React and it talks to a FastAPI backend through a REST API. A user can register, log in, and then add, edit, complete and delete tasks. Tasks can also be searched, filtered and sorted.

We run it on our own machine. The website is at `http://127.0.0.1:5173`, the API is at `http://127.0.0.1:8000`, and the data is stored in a local SQLite database.

## 2. Features we chose and why

Registration is the first thing every user does, and it has clear rules for the email and password. That made it a good fit for equivalence partitioning (email) and boundary value analysis (password length).

Login depends on several things at once: the email format, whether the account exists and whether the password is right. A decision table is an easy way to cover these combinations.

Tasks are the main part of the app. A task can be pending, overdue, completed or deleted, and the user moves it from one to another, so we used state transition testing here.

For scenario-based testing we followed what a new student would normally do, from signing up to coming back later. For error guessing we chose a long password with special characters, because length limits can easily go wrong with such input.

## 3. Test scenarios

| ID | Test scenario | Test cases |
|---|---|---|
| TS-01 | A student signs up. Only valid details should be accepted. | TC-01 to TC-05 |
| TS-02 | A student tries to log in with correct and incorrect details. | TC-06 to TC-09 |
| TS-03 | A task is created, completed, reopened, rescheduled and deleted. | TC-10 |
| TS-04 | A new student uses the app from sign-up until a second login. | TC-11 |
| TS-05 | A student sets a long password that contains special characters. | TC-12 |

The test cases should be run in order, because TC-01 creates the account that later tests use (name `Test User`, email `test.user@example.com`, password `Pass1234`).

## 4. Equivalence Partitioning (registration email)

We divided the email input into groups that the app should handle in the same way, and then took one value from each group.

| Group | Type | Value used | Test case |
|---|---|---|---|
| E1: proper email that is not registered yet | Valid | `test.user@example.com` | TC-01 |
| E2: nothing like `.com` at the end | Invalid | `student@example` | TC-02 |
| E3: no `@` sign | Invalid | `student.example.com` | TC-06 |

E3 is checked on the login form (TC-06), which has the same kind of email field.

| ID | Scenario | Test data | Steps | Expected result |
|---|---|---|---|---|
| TC-01 | TS-01 | Name `Test User`, email `test.user@example.com`, password `Pass1234` | Open the Register page, fill in the form and click **Create account** | The account is created. The Login page opens with the email already filled in and says "Account created. Log in with your new password." |
| TC-02 | TS-01 | Name `Ali`, email `student@example`, password `Pass1234` | Fill in the Register form and click **Create account** | The message "Please enter a valid email address" appears and no account is created. |

## 5. Boundary Value Analysis (password length)

A password has to be 8 to 72 characters long. We tested both limits and the value just outside each of them.

| Length | Boundary | Type | Test case |
|---|---|---|---|
| 7 | Just below the minimum | Invalid | TC-03 |
| 8 | Minimum | Valid | TC-01 |
| 72 | Maximum | Valid | TC-04 |
| 73 | Just above the maximum | Invalid | TC-05 |

TC-01 also covers the minimum, because its password is exactly 8 characters. For the long passwords, the command `python3 -c "print('a'*72)"` prints a string of the length we need.

| ID | Scenario | Test data | Steps | Expected result |
|---|---|---|---|---|
| TC-03 | TS-01 | Name `BVA User`, email `bva7@example.com`, password `Pass123` | Fill in the Register form and click **Create account** | The form is not sent and no account is created. The hint under the password says "1 more character needed". |
| TC-04 | TS-01 | Name `BVA User`, email `bva72@example.com`, password of 72 `a` letters | Register, then log in with the same password | The account is created and the login works. |
| TC-05 | TS-01 | Name `BVA User`, email `bva73@example.com`, password of 73 `a` letters | Open `/docs` on the API and send `POST /register`, since the web form stops at 72 characters | The API returns status 422 and says the password can have at most 72 characters. No account is created. |

## 6. Decision Table Testing (login)

In the table, Y means yes, N means no, and "–" means the condition makes no difference for that rule.

| | R1 | R2 | R3 | R4 |
|---|---|---|---|---|
| **Conditions** | | | | |
| C1: Email format is correct | N | Y | Y | Y |
| C2: Email is registered | – | N | Y | Y |
| C3: Password is correct | – | – | N | Y |
| **Actions** | | | | |
| A1: Form is stopped and asks for a proper email | X | | | |
| A2: "Invalid email or password" is shown | | X | X | |
| A3: User is logged in and sees the dashboard | | | | X |
| **Test case** | TC-06 | TC-07 | TC-08 | TC-09 |

R2 and R3 should give the same message. Otherwise someone could use the login page to find out which emails are registered.

Before these tests the user is logged out, TC-01 has passed, and `nobody@example.com` has no account.

| ID | Scenario | Test data | Steps | Expected result |
|---|---|---|---|---|
| TC-06 | TS-02 | Email `student.example.com`, password `Pass1234` | Enter the details and click **Log in** | The form is not sent. The browser asks for a valid email address. |
| TC-07 | TS-02 | Email `nobody@example.com`, password `Pass1234` | Enter the details and click **Log in** | "Invalid email or password" is shown and the user stays on the Login page. |
| TC-08 | TS-02 | Email `test.user@example.com`, password `WrongPass99` | Enter the details and click **Log in** | "Invalid email or password" is shown and the user stays on the Login page. |
| TC-09 | TS-02 | Email `test.user@example.com`, password `Pass1234` | Enter the details and click **Log in** | The dashboard opens and greets the user as "Test". |

## 7. State Transition Testing (tasks)

```mermaid
stateDiagram-v2
    [*] --> Pending: T1 create (no date, today or later)
    [*] --> Overdue: T2 create (past date)
    Pending --> Overdue: T3 change date to past
    Overdue --> Pending: T4 change date to today or later, or remove it
    Pending --> Completed: T5 mark done
    Overdue --> Completed: T6 mark done
    Completed --> Pending: T7 mark not done (date not past)
    Completed --> Overdue: T8 mark not done (date past)
    Pending --> Deleted: T9 confirm delete
    Overdue --> Deleted: T9 confirm delete
    Completed --> Deleted: T9 confirm delete
    Deleted --> [*]
```

The same states are shown below as a table. A "–" means the action is not possible in that state.

| Current state | Create | Set past date | Set today/future date or remove | Toggle done | Confirm delete | Cancel delete |
|---|---|---|---|---|---|---|
| Not created | Pending (T1) or Overdue (T2) | – | – | – | – | – |
| Pending | – | Overdue (T3) | Pending | Completed (T5) | Deleted (T9) | Pending |
| Overdue | – | Overdue | Pending (T4) | Completed (T6) | Deleted (T9) | Overdue |
| Completed | – | Completed | Completed | Pending (T7) or Overdue (T8) | Deleted (T9) | Completed |
| Deleted | – | – | – | – | – | – |

A task also becomes overdue on its own when the date passes. To avoid waiting, we trigger T3 by editing the date. TC-10 goes through T2 to T9, and T1 is covered when tasks are added in TC-11.

| ID | Scenario | Test data | Steps | Expected result |
|---|---|---|---|---|
| TC-10 | TS-03 | Task `DB Quiz`, user logged in as `test.user@example.com` | 1) Add the task with yesterday's date. 2) Mark it done. 3) Mark it not done. 4) Change the date to 10 days from today. 5) Mark it done. 6) Mark it not done. 7) Change the date to yesterday. 8) Click delete, then **Cancel**. 9) Delete it and confirm. | After steps 1 to 7 the task is: Overdue, Completed, Overdue, Pending, Completed, Pending, Overdue. It is still there after step 8 and is removed after step 9. |

## 8. Scenario-Based Testing

Scenario: a new student, Sara, signs up, adds some coursework, looks for one task, finishes it and logs in again later. The email `scenario.user@example.com` must not be registered before the test.

| ID | Scenario | Test data | Steps | Expected result |
|---|---|---|---|---|
| TC-11 | TS-04 | Name `Sara`, email `scenario.user@example.com`, password `Pass1234`. Task A: `OS Lab Report`, description `memory management`, High priority, due in 2 days. Task B: `Read chapter 5`, Low priority, no date | 1) Register and log in. 2) Add tasks A and B. 3) Search for `memory`. 4) Clear the search and sort **By priority**. 5) Mark A as done. 6) Log out. 7) Type the `/dashboard` address in the browser. 8) Log in again. | Both tasks are added and A shows "Due in 2 days". The search shows only A. A comes before B when sorted by priority. A then moves to Completed. At step 7 the Login page opens instead. After step 8 both tasks are still there, A completed and B pending. |

## 9. Error Guessing

The password limit is 72 characters, but the bcrypt method used to store passwords only reads the first 72 bytes. A character like `é` takes 2 bytes, so our guess is that part of a long password with such characters may be ignored.

| ID | Scenario | Test data | Steps | Expected result |
|---|---|---|---|---|
| TC-12 | TS-05 | Name `Unicode User`, email `unicode@example.com`, password of 40 `é` characters | 1) Register with this password. 2) Try to log in using only the first 36 characters. | The login at step 2 fails with "Invalid email or password". It is also acceptable if step 1 rejects the password and explains why. |

## 10. Coverage

| Technique | Test cases |
|---|---|
| Equivalence Partitioning | TC-01, TC-02 |
| Boundary Value Analysis | TC-01, TC-03, TC-04, TC-05 |
| Decision Table Testing | TC-06 to TC-09 |
| State Transition Testing | TC-10 |
| Scenario-Based Testing | TC-11 |
| Error Guessing | TC-12 |

There are 12 test cases altogether. TC-01 is used for two techniques.
