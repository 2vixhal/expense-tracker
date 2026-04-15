# Quick Start Guide

Get up and running with Expense Tracker in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js (need v18+)
node --version

# Check Ruby (need v3.3+)
ruby --version

# Check Rails (need v8.1+)
rails --version

# Check SQLite3
sqlite3 --version
```

## Installation Steps

### 1. Install Dependencies (2 minutes)

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
bundle install
cd ..
```

### 2. Setup Database (1 minute)

```bash
cd backend
rails db:create
rails db:migrate
cd ..
```

### 3. Start Servers (30 seconds)

**Terminal 1 - Backend:**
```bash
cd backend
rails server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 4. Open Application

Navigate to: [http://localhost:5173](http://localhost:5173)

## First Steps

1. **Create an Account**
   - Click "Create Account"
   - Name: "My Wallet"
   - Initial Amount: 1000
   - Click Save

2. **Add Your First Transaction**
   - Click "Add Debit / Credit"
   - Select "Debit"
   - Amount: 50
   - Category: Food
   - Account: My Wallet
   - Click Save

3. **Check Your Balance**
   - Click "Check Balance"
   - See your current balance: ₹950
   - Click "Spending Analysis" for details

## Troubleshooting

### Backend won't start
```bash
cd backend
bundle install
rails db:reset
rails server
```

### Frontend won't start
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Tests won't run
```bash
# Backend
cd backend
bundle install
bundle exec rspec

# Frontend
npm install
npm test
```

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- Run tests to ensure everything works:
  - Backend: `cd backend && bundle exec rspec`
  - Frontend: `npm test`

## Getting Help

- Check existing [GitHub Issues](https://github.com/yourusername/expense-tracker/issues)
- Create a new issue if you need help
- Read the troubleshooting section in README.md

Happy tracking! 💰
