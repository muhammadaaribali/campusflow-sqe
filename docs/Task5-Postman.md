# Task 5: API Testing Using Postman

## 1. API requests

We tested six API requests with Postman on our local backend. The collection is saved as `postman/CampusFlow.postman_collection.json`. The first request logs in and saves the token, which the task requests then use.

| No. | Request | Method and endpoint | Status check | Response fields checked | Result |
|---|---|---|---|---|---|
| 1 | Login | `POST /login` | 200 | `access_token` is present | Pass |
| 2 | Create task | `POST /tasks` | 200 | `title` and `completed` | Pass |
| 3 | Get tasks | `GET /tasks` | 200 | The new task is in the list | Pass |
| 4 | Update task | `PUT /tasks/{id}` | 200 | `title` and `priority` | Pass |
| 5 | Delete task | `DELETE /tasks/{id}` | 200 | `message` | Pass |
| 6 | Login with wrong password (negative case) | `POST /login` | 401 | `detail` | Pass |

## 2. Execution results

We ran the whole collection in the Postman Collection Runner on 29 November 2026. All 12 tests passed and none failed. The average response time was 113 ms.

![Postman collection run results](../postman/run-results.png)
