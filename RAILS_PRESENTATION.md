# Ruby on Rails -- Presentation Content (7 Slides)

---

## Slide 1: Title Slide

### Building a CRUD Application with Ruby on Rails

**Spending Tracker -- React Frontend + Rails API Backend**

- **Presented by:** Vishal Suthar
- **Tech Stack:** React 19 (Frontend) + Ruby on Rails 8.1 (Backend) + SQLite3 (Database)

> *Key Takeaway: Rails lets you build a full backend API in under 50 lines of Ruby code.*

---

## Slide 2: What is Ruby on Rails?

### Ruby on Rails -- A Web Application Framework

**Ruby** is a programming language (like Python, JavaScript).
**Rails** is a framework built on Ruby that makes building web applications fast and easy.

**Created by:** David Heinemyer Hansson (DHH) in 2004

### Two Core Principles

| Principle | Meaning |
|-----------|---------|
| **Convention over Configuration** | Rails makes smart defaults for you -- file names, folder structure, database table names -- so you write less boilerplate code |
| **DRY (Don't Repeat Yourself)** | Write a piece of logic once and reuse it everywhere. Rails encourages minimal duplication |

### Why Rails?

- **Fast to develop** -- generate models, controllers, and routes with single commands
- **Built-in ORM** -- talk to the database using Ruby instead of writing SQL
- **RESTful by design** -- follows standard web API conventions out of the box
- **Huge ecosystem** -- thousands of "gems" (libraries) available for any feature

### Companies Using Rails

GitHub, Shopify, Airbnb, Basecamp, Twitch, Dribbble

---

## Slide 3: MVC Architecture

### MVC -- The Backbone of Rails

Rails organizes code into three layers: **Model**, **View**, and **Controller**.

```
   React (User Interface)
         |
         | HTTP Request (GET /accounts)
         v
   ┌─────────────┐
   │   Routes     │  --> Maps URL to the right controller
   └─────┬───────┘
         v
   ┌─────────────┐
   │ Controller   │  --> Receives request, coordinates everything
   └─────┬───────┘
         v
   ┌─────────────┐
   │   Model      │  --> Talks to database, validates data
   └─────┬───────┘
         v
   ┌─────────────┐
   │  Database    │  --> Stores the actual data (SQLite)
   └─────────────┘
         |
         | JSON Response
         v
   React updates UI
```

| Layer | Responsibility | In Our Project |
|-------|---------------|----------------|
| **Model** | Defines data structure, validations, relationships | `Account`, `Transaction` models |
| **View** | What the user sees | React frontend (we used `--api` mode, so Rails has no views) |
| **Controller** | Handles requests, calls models, sends response | `AccountsController`, `TransactionsController` |

> **In our project:** Since React handles the UI, Rails runs in **API-only mode** -- it only sends and receives JSON data, no HTML pages.

---

## Slide 4: Active Record -- Models & Database

### Active Record -- The "M" in MVC

Active Record is the Rails ORM (Object-Relational Mapping). It connects Ruby classes to database tables, so you can use Ruby methods instead of writing raw SQL.

### Naming Convention (Rails does this automatically)

| Model Class (singular) | Database Table (plural) |
|------------------------|------------------------|
| `Account` | `accounts` |
| `Transaction` | `transactions` |

### Migrations -- Version Control for Database

Migrations are Ruby files that define how to create or modify database tables:

```ruby
# db/migrate/20260402_create_accounts.rb
create_table :accounts do |t|
  t.string  :name
  t.decimal :initial_amount
  t.timestamps               # auto-adds created_at & updated_at
end
```

Run `rails db:migrate` to apply them to the database.

### Associations -- Relationships Between Tables

```ruby
class Account < ApplicationRecord
  has_many :transactions, dependent: :destroy   # One account has many transactions
end

class Transaction < ApplicationRecord
  belongs_to :account                           # Each transaction belongs to one account
end
```

`dependent: :destroy` = If an account is deleted, all its transactions are deleted too.

### Validations -- Rules Before Saving

```ruby
validates :name, presence: true                                    # name can't be blank
validates :amount, numericality: { greater_than: 0 }               # must be positive
validates :transaction_type, inclusion: { in: %w[debit credit] }   # must be debit or credit
validates :category, presence: true, if: -> { transaction_type == "debit" }  # conditional
```

If any validation fails, the record is **not saved** and error messages are returned.

### Active Record vs Raw SQL

| Task | SQL | Active Record (Ruby) |
|------|-----|---------------------|
| Get all | `SELECT * FROM accounts` | `Account.all` |
| Find one | `SELECT * FROM accounts WHERE id = 1` | `Account.find(1)` |
| Create | `INSERT INTO accounts (name) VALUES ('SBI')` | `Account.create(name: "SBI")` |
| Update | `UPDATE accounts SET name = 'HDFC' WHERE id = 1` | `account.update(name: "HDFC")` |
| Delete | `DELETE FROM accounts WHERE id = 1` | `account.destroy` |

---

## Slide 5: Routes & Controllers

### Routes -- Mapping URLs to Code

```ruby
# config/routes.rb
Rails.application.routes.draw do
  resources :accounts, only: [:index, :create]
  resources :transactions, only: [:index, :create, :update, :destroy]
end
```

`resources` is a single-line shortcut that generates all RESTful routes:

| HTTP Method | URL | Controller Action | Purpose |
|-------------|-----|-------------------|---------|
| GET | `/accounts` | `accounts#index` | List all accounts |
| POST | `/accounts` | `accounts#create` | Create new account |
| GET | `/transactions` | `transactions#index` | List all transactions |
| POST | `/transactions` | `transactions#create` | Create transaction |
| PATCH | `/transactions/:id` | `transactions#update` | Update a transaction |
| DELETE | `/transactions/:id` | `transactions#destroy` | Delete a transaction |

### Controllers -- Handling the Request

```ruby
class AccountsController < ApplicationController
  # GET /accounts
  def index
    accounts = Account.all.order(created_at: :asc)
    render json: accounts                              # Send back JSON
  end

  # POST /accounts
  def create
    account = Account.new(account_params)
    if account.save
      render json: account, status: :created           # 201 Created
    else
      render json: { errors: account.errors.full_messages }, status: :unprocessable_entity  # 422
    end
  end

  private
  def account_params
    params.require(:account).permit(:name, :initial_amount)   # Strong Parameters
  end
end
```

### Key Controller Concepts

| Concept | What It Does |
|---------|-------------|
| **`render json:`** | Converts Ruby objects to JSON and sends as HTTP response |
| **`status: :created`** | Sets HTTP status code to 201 (resource created successfully) |
| **Strong Parameters** (`account_params`) | Security feature -- only allows specified fields through. Prevents users from injecting unwanted fields |
| **`params[:id]`** | Extracts the ID from the URL (e.g., `/transactions/5` → `params[:id]` = 5) |

---

## Slide 6: Connecting React + Rails

### The Architecture

```
┌──────────────────────┐          HTTP/JSON           ┌─────────────────────┐
│                      │  ────────────────────────►   │                     │
│   React Frontend     │                              │   Rails API Backend │
│   (localhost:5173)   │  ◄────────────────────────   │   (localhost:3000)  │
│                      │                              │                     │
│  - UI Components     │       GET /accounts          │  - Routes           │
│  - State Management  │       POST /transactions     │  - Controllers      │
│  - User Interaction  │       PATCH /transactions/1  │  - Models           │
│                      │       DELETE /transactions/1  │  - Database         │
└──────────────────────┘                              └─────────────────────┘
```

### Step 1: Enable CORS on Rails

React (port 5173) and Rails (port 3000) are on different origins. Browsers block this by default. CORS tells Rails to allow it:

```ruby
# config/initializers/cors.rb
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins "*"
    resource "*", headers: :any,
      methods: [:get, :post, :put, :patch, :delete, :options, :head]
  end
end
```

### Step 2: API Layer in React (`src/api.js`)

A simple wrapper around `fetch()` that talks to Rails:

```javascript
const API_URL = "http://localhost:3000";

export async function fetchAccounts() {
  const res = await fetch(`${API_URL}/accounts`);       // GET
  return res.json();
}

export async function createAccount(account) {
  const res = await fetch(`${API_URL}/accounts`, {
    method: "POST",                                      // POST
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ account }),
  });
  return res.json();
}

// Similarly: createTransaction, updateTransaction, deleteTransaction
```

### Step 3: React Calls the API

```javascript
// Load data on page load
useEffect(() => {
  api.fetchAccounts().then(setAccounts);
  api.fetchTransactions().then(setTransactions);
}, []);

// Create new account
async function addAccount(newAccount) {
  const saved = await api.createAccount({ name: "SBI", initial_amount: 5000 });
  setAccounts(prev => [...prev, saved]);
}
```

---

## Slide 7: Full Request Flow + Key Takeaways

### Tracing a Request: "User Creates an Account"

```
1. USER clicks "Save" in React
        │
2. React sends:  POST http://localhost:3000/accounts
                  Body: { "account": { "name": "HDFC", "initial_amount": 5000 } }
        │
3. RAILS ROUTER matches POST /accounts → AccountsController#create
        │
4. CONTROLLER runs:
        account = Account.new(name: "HDFC", initial_amount: 5000)
        account.save
        │
5. ACTIVE RECORD:
        - Runs validations (name present? amount >= 0? ✓)
        - Executes: INSERT INTO accounts (name, initial_amount) VALUES ('HDFC', 5000)
        - Sets created_at and updated_at automatically
        │
6. CONTROLLER responds:
        { "id": 3, "name": "HDFC", "initial_amount": "5000.0", "created_at": "..." }
        │
7. REACT receives JSON, updates state, UI re-renders with new account
```

### Rails Commands Used

| Command | Purpose |
|---------|---------|
| `rails new backend --api` | Create API-only Rails app |
| `rails generate model Account name:string` | Generate model + migration |
| `rails db:migrate` | Create tables in database |
| `rails db:seed` | Insert sample data |
| `rails server` | Start the server on port 3000 |
| `rails routes` | View all API endpoints |
| `rails console` | Interactive Ruby shell with app loaded |
| `bundle install` | Install gem dependencies |

### Key Takeaways

1. **Rails is fast to build with** -- we created a full CRUD API in ~50 lines of Ruby
2. **Convention over Configuration** -- naming a model `Account` automatically maps to the `accounts` table
3. **Active Record eliminates SQL** -- write Ruby instead of database queries
4. **MVC keeps code organized** -- Models for data, Controllers for logic, React for UI
5. **API mode** makes Rails a perfect backend for any frontend framework
6. **Strong Parameters** protect against malicious data injection
7. **Validations** ensure data integrity at the model level before it reaches the database

### Project Structure (Files That Matter)

```
expense-tracker/
├── src/                          # React Frontend
│   ├── api.js                    # Talks to Rails API
│   ├── App.jsx                   # Main component, calls API
│   └── components/               # UI components
│
└── backend/                      # Rails Backend
    ├── app/
    │   ├── models/
    │   │   ├── account.rb        # Account model (6 lines)
    │   │   └── transaction.rb    # Transaction model (8 lines)
    │   └── controllers/
    │       ├── accounts_controller.rb      # Account CRUD (22 lines)
    │       └── transactions_controller.rb  # Transaction CRUD (39 lines)
    ├── config/
    │   ├── routes.rb             # API routes (4 lines)
    │   └── initializers/cors.rb  # CORS config (9 lines)
    └── db/
        ├── migrate/              # Database table definitions
        └── seeds.rb              # Sample data
```

---

*End of Presentation*
