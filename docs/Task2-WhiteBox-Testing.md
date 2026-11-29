# Task 2: Basic White-Box Testing

## 1. Selected function

We picked `dueLabel` from `frontend/src/utils/date.ts`. It decides the due date text shown under each task, and it has several conditions. In it, `days` is the number of days from today to the due date, so a negative number means the date has passed. We added the node comments to match the graph.

```ts
export function dueLabel(task: Task): DueLabel | null {
  // node 1
  const days = daysUntil(task.due_date)
  // nodes 2, 3
  if (days === null) return null
  // nodes 4, 5
  if (task.completed) return { text: formatDate(task.due_date), tone: "muted" }
  // nodes 6, 7, 8, 9
  if (days < 0) return { text: `Overdue by ${-days} ${-days === 1 ? "day" : "days"}`, tone: "danger" }
  // nodes 10, 11
  if (days === 0) return { text: "Due today", tone: "warning" }
  // nodes 12, 13
  if (days === 1) return { text: "Due tomorrow", tone: "warning" }
  // nodes 14, 15
  if (days <= 7) return { text: `Due in ${days} days`, tone: "info" }
  // node 16
  return { text: `Due ${formatDate(task.due_date)}`, tone: "muted" }
}
```

## 2. Control Flow Graph

```mermaid
flowchart TD
    n1["1: calculate days"] --> n2{"2: days is null?"}
    n2 -- T --> n3["3: return nothing"]
    n2 -- F --> n4{"4: completed?"}
    n4 -- T --> n5["5: return date only"]
    n4 -- F --> n6{"6: days < 0?"}
    n6 -- T --> n7{"7: overdue by 1?"}
    n7 -- T --> n8["8: return '... day'"]
    n7 -- F --> n9["9: return '... days'"]
    n6 -- F --> n10{"10: days = 0?"}
    n10 -- T --> n11["11: return 'Due today'"]
    n10 -- F --> n12{"12: days = 1?"}
    n12 -- T --> n13["13: return 'Due tomorrow'"]
    n12 -- F --> n14{"14: days <= 7?"}
    n14 -- T --> n15["15: return 'Due in N days'"]
    n14 -- F --> n16["16: return 'Due date'"]
    n3 --> n17(["17: end"])
    n5 --> n17
    n8 --> n17
    n9 --> n17
    n11 --> n17
    n13 --> n17
    n15 --> n17
    n16 --> n17
```

T means the condition is true and F means it is false. Node 7 is the `? :` part of the code that chooses "day" or "days", so it also counts as a condition.

## 3. Cyclomatic complexity

The graph has 17 nodes (N) and 23 edges (E).

**V(G) = E − N + 2 = 23 − 17 + 2 = 8**

We can check this with the 7 decision nodes (2, 4, 6, 7, 10, 12 and 14), since 7 + 1 = 8.

## 4. Independent paths and test cases

The complexity is 8, so there are 8 independent paths. We made one test case for each path. Dates are counted from the day of testing.

| Test case | Path (nodes) | Due date | Completed | Expected result |
|---|---|---|---|---|
| WB-01 | 1-2-3-17 | None | No | Nothing is returned |
| WB-02 | 1-2-4-5-17 | 5 days from today | Yes | Only the date, tone `muted` |
| WB-03 | 1-2-4-6-7-8-17 | Yesterday | No | "Overdue by 1 day", tone `danger` |
| WB-04 | 1-2-4-6-7-9-17 | 3 days ago | No | "Overdue by 3 days", tone `danger` |
| WB-05 | 1-2-4-6-10-11-17 | Today | No | "Due today", tone `warning` |
| WB-06 | 1-2-4-6-10-12-13-17 | Tomorrow | No | "Due tomorrow", tone `warning` |
| WB-07 | 1-2-4-6-10-12-14-15-17 | 5 days from today | No | "Due in 5 days", tone `info` |
| WB-08 | 1-2-4-6-10-12-14-16-17 | 10 days from today | No | "Due" followed by the date, tone `muted` |
