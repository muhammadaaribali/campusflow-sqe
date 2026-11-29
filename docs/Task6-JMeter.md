# Task 6: Performance Testing Using JMeter

## 1. Test setup

We load tested the login endpoint, `POST /login`, on our local backend using Apache JMeter 5.6.3. We chose login because the server has to check the password on every request, and the test does not change any data. JMeter and the application ran on the same computer, which has 12 logical processors and 15 GB of RAM. The test plan is `jmeter/CampusFlow-load-test.jmx`.

| Setting | Test 1 | Test 2 |
|---|---|---|
| Virtual users | 5 | 20 |
| Ramp-up time | 5 seconds | 5 seconds |
| Requests per user | 50 | 50 |
| Total requests | 250 | 1000 |

## 2. Results

| Measure | 5 users | 20 users |
|---|---|---|
| Average response time | 258 ms | 482 ms |
| Throughput | 15.0 requests per second | 33.8 requests per second |
| Error rate | 0% | 0% |

![JMeter statistics for 5 users](../jmeter/results/5-users-statistics.png)

![JMeter statistics for 20 users](../jmeter/results/20-users-statistics.png)

## 3. Performance comparison

With 20 users, the average response time rose from 258 ms to 482 ms, which is about 1.9 times longer. Throughput rose from 15.0 to 33.8 requests per second, about 2.3 times, although the number of users went up 4 times. No request failed in either test.

The most likely reason is that checking a password needs a lot of processor time. With 20 users, more requests were competing for the processor at once, along with JMeter itself, so each request took longer. The server handled both loads without errors, but its speed did not grow in step with the number of users.
