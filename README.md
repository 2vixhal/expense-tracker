# 💰 Expense Tracker

A full-stack expense tracking application built with React and Ruby on Rails. Track your spending across multiple accounts, categorize transactions, and analyze your spending habits with detailed reports.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.2.4-61DAFB?logo=react)
![Rails](https://img.shields.io/badge/Rails-8.1.3-CC0000?logo=ruby-on-rails)

## ✨ Features

- 📊 **Multiple Account Management** - Track expenses across different accounts (Savings, Checking, etc.)
- 💳 **Transaction Tracking** - Record debits and credits with categories
- 📈 **Balance Calculations** - Real-time balance updates with monthly breakdowns
- 🎯 **Spending Analysis** - Visualize spending by category with detailed analytics
- 🔒 **Balance Protection** - Prevents overdrafts with backend validation
- 🌓 **Dark/Light Mode** - Toggle between themes for comfortable viewing
- ✅ **Comprehensive Testing** - Full test coverage for both frontend and backend

## 🏗️ Architecture

### Frontend (React + Vite)
- Modern React with Hooks
- Responsive UI with CSS Grid/Flexbox
- API-driven architecture (no client-side calculations)
- Component-based design
- Vitest for testing

### Backend (Ruby on Rails)
- RESTful API design
- Server-side calculations for data integrity
- SQLite database
- RSpec for testing
- Comprehensive validations

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Ruby** (v3.3 or higher) - [Download](https://www.ruby-lang.org/)
- **Rails** (v8.1 or higher) - Install with `gem install rails`
- **SQLite3** - Usually pre-installed on macOS/Linux

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/expense-tracker.git
cd expense-tracker
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install Ruby dependencies
bundle install

# Set up the database
rails db:create
rails db:migrate

# (Optional) Seed with sample data
rails db:seed

# Start the Rails server (runs on http://localhost:3000)
rails server
```

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to project root
cd expense-tracker

# Install Node dependencies
npm install

# Start the development server (runs on http://localhost:5173)
npm run dev
```

### 4. Access the Application

Open your browser and navigate to:
- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:3000](http://localhost:3000)

## 🧪 Running Tests

### Backend Tests (RSpec)

```bash
cd backend

# Install test dependencies
bundle install

# Run all tests
bundle exec rspec

# Run specific test file
bundle exec rspec spec/models/account_spec.rb

# Run with documentation format
bundle exec rspec --format documentation
```

### Frontend Tests (Vitest)

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run coverage
```

## 📁 Project Structure

```
expense-tracker/
├── backend/                   # Rails API
│   ├── app/
│   │   ├── controllers/      # API controllers
│   │   │   ├── accounts_controller.rb
│   │   │   └── transactions_controller.rb
│   │   └── models/           # Data models
│   │       ├── account.rb
│   │       └── transaction.rb
│   ├── config/
│   │   └── routes.rb         # API routes
│   ├── db/                   # Database files
│   │   └── migrate/          # Migrations
│   └── spec/                 # RSpec tests
│       ├── models/
│       ├── requests/
│       └── factories/
│
├── src/                      # React frontend
│   ├── components/          # React components
│   │   ├── AddTransaction.jsx
│   │   ├── CheckBalance.jsx
│   │   ├── CreateAccount.jsx
│   │   └── PastTransactions.jsx
│   ├── hooks/               # Custom React hooks
│   ├── context/             # React Context
│   ├── __tests__/           # Vitest tests
│   ├── api.js               # API client
│   └── App.jsx              # Main app component
│
├── package.json             # Node dependencies
└── README.md               # This file
```

## 🔌 API Endpoints

### Accounts

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/accounts` | Get all accounts |
| POST | `/accounts` | Create new account |
| GET | `/accounts/balances` | Get account balances with monthly data |
| GET | `/accounts/analysis` | Get spending analysis |

### Transactions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/transactions` | Get all transactions |
| POST | `/transactions` | Create new transaction |
| PATCH | `/transactions/:id` | Update transaction |
| DELETE | `/transactions/:id` | Delete transaction |

## 💡 Usage Examples

### Creating an Account

1. Click on **"Create Account"**
2. Enter account name (e.g., "Savings")
3. Enter initial amount (e.g., 1000)
4. Click **Save**

### Adding a Transaction

1. Click on **"Add Debit / Credit"**
2. Select transaction type (Debit or Credit)
3. Enter amount
4. For Debit: Select category (Food, Transport, Entertainment, etc.)
5. For Credit: Enter source (Salary, Gift, etc.)
6. Select account
7. Click **Save**

### Checking Balance

1. Click on **"Check Balance"**
2. View current balance for each account
3. See start-of-month balance and monthly spending
4. Click **"Spending Analysis"** for detailed breakdown

## 🛡️ Key Features

### 1. Balance Protection
The system prevents transactions that would result in negative balances:
- Backend validation ensures data integrity
- Transactions exceeding available balance are rejected
- Clear error messages guide users

### 2. Server-Side Calculations
All financial calculations happen on the backend:
- Current balance per account
- Monthly spending summaries
- Category-wise spending breakdown
- Start-of-month balances

This ensures data accuracy and prevents client-side manipulation.

### 3. Transaction History
- View all past transactions sorted by date
- Edit existing transactions (with balance checks)
- Delete transactions
- Filter by account

## 🔧 Configuration

### Backend Configuration

Edit `backend/config/database.yml` for database settings.

### Frontend Configuration

Update API URL in `src/api.js`:

```javascript
const API_URL = "http://localhost:3000"; // Change for production
```

### Environment Variables

Create `.env` files for environment-specific settings:

**Backend** (`backend/.env`):
```
RAILS_ENV=development
DATABASE_URL=sqlite3:db/development.sqlite3
```

**Frontend** (`.env`):
```
VITE_API_URL=http://localhost:3000
```

## 🐛 Troubleshooting

### Backend Issues

**Database errors:**
```bash
cd backend
rails db:reset
rails db:migrate
```

**Port already in use:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Frontend Issues

**Module not found errors:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Port already in use:**
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Write tests for new features
- Follow existing code style
- Update documentation as needed
- Ensure all tests pass before submitting PR

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://react.dev/)
- Backend powered by [Ruby on Rails](https://rubyonrails.org/)
- Testing with [Vitest](https://vitest.dev/) and [RSpec](https://rspec.info/)
- Icons and UI inspiration from modern design principles

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ by Vishal Suthar**

⭐ Star this repo if you find it helpful!
