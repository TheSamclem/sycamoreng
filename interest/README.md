# Interest Service

Quick setup and usage for the `interest` microservice.

## Requirements
- Node.js 16+
- PostgreSQL

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file in the `interest` folder (or set env vars):

```
DB_NAME=wallet_db
DB_USER=postgres
DB_PASS=password
DB_HOST=localhost
```

3. Run Sequelize migrations (install `sequelize-cli` globally or as dev dependency):

```bash
npx sequelize-cli db:migrate --url "postgres://$DB_USER:$DB_PASS@$DB_HOST/$DB_NAME"
```

## Run

Start your app (if there's a runner) or import the service and call functions directly.

## Tests

Run Jest tests:

```bash
npm install --save-dev jest ts-jest @types/jest
npm test
```

## What’s included
- `interest.service.ts` — contains `applyDailyInterest` which applies daily interest to all wallets.
- `models/Wallet.ts` and `models/InterestLog.ts` — Sequelize models.
- `migrations/` — Sequelize migrations to create the required tables.

Adjust the DB connection details to match your environment.
