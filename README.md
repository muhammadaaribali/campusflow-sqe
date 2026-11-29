# CampusFlow: Software Quality Engineering Testing

SE3002 Software Quality Engineering, Assignment 3.

| Group member | Roll number |
|---|---|
| Muhammad Aarib Ali | 24P-3036 |
| Muhammad Shafay Naeem | 24P-3089 |

## Credit

The application we tested, CampusFlow, was written by Muhammad Zaheeb. The `frontend` and `backend` folders are copies of the original repositories:

- https://github.com/Muhammad-Zaheeb/campusflow-frontend
- https://github.com/Muhammad-Zaheeb/campusflow

Our group added the testing work.

## Folders

| Folder | Contents |
|---|---|
| `frontend` | Original React application |
| `backend` | Original FastAPI application |
| `docs` | Testing report and execution evidence |
| `selenium` | Selenium tests |
| `jmeter` | JMeter test plan and results |
| `postman` | Postman collection and results |

## Setup

You need Python 3.11, Node.js 20.19.x or later in the 20.x series, or Node.js 22.12 or newer, Google Chrome, Postman and Apache JMeter.

### 1. Backend

```bash
cd backend
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
```

In `.env`, set these values:

```
DATABASE_URL=sqlite:///./campusflow-local.sqlite3
SECRET_KEY=any-long-random-text
ALGORITHM=HS256
```

Then start the server:

```bash
uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### 2. Frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev -- --host 127.0.0.1 --port 5173
```

Open http://127.0.0.1:5173.

## Running the tests

Keep the backend and frontend running. Register this account first, because the tests use it: name `Test User`, email `test.user@example.com`, password `Pass1234`. Run each command block below from the repository root.

### Selenium

```bash
cd selenium
npm install
npm test
```

The log and screenshots are saved in `selenium/results`.

### Postman

Import `postman/CampusFlow.postman_collection.json` into Postman, open the collection and click **Run**.

### JMeter

```bash
cd jmeter
mkdir -p my-run
jmeter -n -t CampusFlow-load-test.jmx -Jusers=5 -l my-run/5-users.jtl -e -o my-run/5-users-report
jmeter -n -t CampusFlow-load-test.jmx -Jusers=20 -l my-run/20-users.jtl -e -o my-run/20-users-report
```
