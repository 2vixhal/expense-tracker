# Expense Tracker — Rails API Backend

A simple Ruby on Rails API backend for the Spending Tracker React app.

## Tech Stack

- **Ruby** 3.4 + **Rails** 8.1 (API-only mode)
- **SQLite3** database (no setup needed)
- **Rack CORS** for cross-origin requests from the React frontend

## Setup

```bash
cd backend
bundle install        # install gems
rails db:create       # create SQLite database
rails db:migrate      # run migrations to create tables
rails db:seed         # add sample data (optional)
rails server          # start server on http://localhost:3000
```

## Database Schema

### accounts
| Column         | Type    | Description              |
|----------------|---------|--------------------------|
| id             | integer | Primary key (auto)       |
| name           | string  | Account name             |
| initial_amount | decimal | Starting balance         |
| created_at     | datetime| Auto-set by Rails        |
| updated_at     | datetime| Auto-set by Rails        |

### transactions
| Column           | Type     | Description                        |
|------------------|----------|------------------------------------|
| id               | integer  | Primary key (auto)                 |
| transaction_type | string   | "debit" or "credit"                |
| amount           | decimal  | Transaction amount                 |
| category         | string   | Spending category (debits only)    |
| received_from    | string   | Source of money (credits only)     |
| date             | datetime | When the transaction happened      |
| account_id       | integer  | Foreign key → accounts table       |
| created_at       | datetime | Auto-set by Rails                  |
| updated_at       | datetime | Auto-set by Rails                  |

## API Endpoints

| Method | URL                  | Action                  |
|--------|----------------------|-------------------------|
| GET    | /accounts            | List all accounts       |
| POST   | /accounts            | Create a new account    |
| GET    | /transactions        | List all transactions   |
| POST   | /transactions        | Create a new transaction|
| PATCH  | /transactions/:id    | Update a transaction    |
| DELETE | /transactions/:id    | Delete a transaction    |

## Key Files to Understand

```
backend/
├── app/
│   ├── controllers/
│   │   ├── accounts_controller.rb      # Handles account CRUD
│   │   └── transactions_controller.rb  # Handles transaction CRUD
│   └── models/
│       ├── account.rb                  # Account model + validations
│       └── transaction.rb              # Transaction model + validations
├── config/
│   ├── routes.rb                       # API routes definition
│   └── initializers/
│       └── cors.rb                     # CORS config (allows frontend)
├── db/
│   ├── migrate/                        # Database migration files
│   └── seeds.rb                        # Sample data
└── Gemfile                             # Ruby dependencies
```

## How It Works

1. **Models** (`app/models/`) define the data structure and validations
2. **Controllers** (`app/controllers/`) handle HTTP requests and return JSON
3. **Routes** (`config/routes.rb`) map URLs to controller actions
4. **CORS** (`config/initializers/cors.rb`) allows the React app (port 5173) to make requests
5. The React frontend calls these API endpoints using `fetch()` from `src/api.js`
