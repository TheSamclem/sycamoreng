# Indempotency Wallets Service

Quick setup and usage for the `indempotency_wallets` microservice.

## Requirements
- Node.js 16+
- PostgreSQL

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file in the `indempotency_wallets` folder (or set env vars):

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

Import and call the `transferMoney` function in `services/transfer.service.ts`.

## Tests

Run Jest tests:

```bash
npm install --save-dev jest ts-jest @types/jest
npm test
```

## What’s included
- `services/transfer.service.ts` — contains `transferMoney` with idempotency handling.
- `models/Wallet.ts` and `models/TransactionLogs.ts` — Sequelize models.
- `migrations/` — Sequelize migrations to create the required tables.
