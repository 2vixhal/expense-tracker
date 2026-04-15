# React Learning Report — Expense Tracker App

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack & Dependencies](#2-tech-stack--dependencies)
3. [Project Structure](#3-project-structure)
4. [File-by-File Breakdown](#4-file-by-file-breakdown)
   - [main.jsx — Application Entry Point](#41-mainjsx--application-entry-point)
   - [App.jsx — Root Component](#42-appjsx--root-component)
   - [constants.js — Shared Constants](#43-constantsjs--shared-constants)
   - [CreateAccount.jsx — Account Creation Form](#44-createaccountjsx--account-creation-form)
   - [AddTransaction.jsx — Debit/Credit Entry Form](#45-addtransactionjsx--debitcredit-entry-form)
   - [CheckBalance.jsx — Balance Dashboard](#46-checkbalancejsx--balance-dashboard)
   - [PastTransactions.jsx — Transaction History](#47-pasttransactionsjsx--transaction-history)
   - [index.css — Global Styles](#48-indexcss--global-styles)
   - [App.css — Component Styles](#49-appcss--component-styles)
5. [React Concepts Used](#5-react-concepts-used)
   - [Components](#51-components)
   - [Props](#52-props)
   - [State (useState)](#53-state-usestate)
   - [Side Effects (useEffect)](#54-side-effects-useeffect)
   - [Conditional Rendering](#55-conditional-rendering)
   - [List Rendering & Keys](#56-list-rendering--keys)
   - [Controlled Components (Forms)](#57-controlled-components-forms)
   - [Lifting State Up](#58-lifting-state-up)
   - [Lazy Initializers](#59-lazy-initializers)
   - [Callback Props (Child → Parent Communication)](#510-callback-props-child--parent-communication)
6. [Data Flow Diagram](#6-data-flow-diagram)
7. [State Summary Table](#7-state-summary-table)
8. [Props Summary Table](#8-props-summary-table)
9. [Key Takeaways](#9-key-takeaways)

---

## 1. Project Overview

This is a **Spending Tracker** — a single-page React application that lets users:

- **Create deposit accounts** (e.g. "SBI Savings", "Cash")
- **Add debit (expense) or credit (income) transactions** against those accounts
- **Check balances** per account and overall, with a spending analysis breakdown by category
- **View, edit, and delete past transactions**

All data is persisted in the browser's **localStorage**, so it survives page refreshes without needing a backend or database.

---

## 2. Tech Stack & Dependencies

| Tool         | Version  | Purpose                          |
|-------------|----------|----------------------------------|
| React        | ^19.2.4  | UI library (component model)     |
| React DOM    | ^19.2.4  | Renders React to the browser DOM |
| Vite         | ^8.0.0   | Dev server & build tool          |
| ESLint       | ^9.39.4  | Code linting / quality           |

> The project has **zero runtime dependencies** beyond React itself — no router, no state management library, no UI framework. Everything is built from scratch, which makes it an excellent learning project.

---

## 3. Project Structure

```
expense-tracker/
├── package.json            # Project metadata & dependencies
├── src/
│   ├── main.jsx            # Entry point — mounts React to the DOM
│   ├── App.jsx             # Root component — holds all state & logic
│   ├── constants.js        # Shared constants (currency symbol, categories)
│   ├── index.css           # Global base styles (reset, body, fonts)
│   ├── App.css             # All component styles
│   └── components/
│       ├── CreateAccount.jsx     # Form to create a new account
│       ├── AddTransaction.jsx    # Form to add a debit/credit entry
│       ├── CheckBalance.jsx      # Balance display + spending analysis
│       └── PastTransactions.jsx  # Transaction list with edit/delete
```

---

## 4. File-by-File Breakdown

### 4.1 `main.jsx` — Application Entry Point

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

**What it does:**
- Uses React 18+'s `createRoot` API (instead of the legacy `ReactDOM.render`) to mount the app.
- Wraps `<App />` in `<StrictMode>`, which enables additional development warnings (e.g. detecting unsafe lifecycle methods, unexpected side effects).
- Imports `index.css` for global styles.

**React concepts:** `createRoot`, `StrictMode`, JSX rendering.

---

### 4.2 `App.jsx` — Root Component (The Brain)

This is the most important file. It holds **all shared state** and passes data down to children via props.

#### State Variables

| State Variable    | Type     | Initial Value                  | Purpose                                  |
|-------------------|----------|--------------------------------|------------------------------------------|
| `accounts`        | Array    | `[]` (or from localStorage)    | List of deposit accounts                 |
| `transactions`    | Array    | `[]` (or from localStorage)    | List of all debit/credit transactions    |
| `activeSection`   | String/null | `null`                      | Which section panel is currently visible |

#### Hooks Used

1. **`useState` (×3)** — Manages `accounts`, `transactions`, and `activeSection`.
2. **`useEffect` (×2)** — Syncs `accounts` and `transactions` to localStorage whenever they change.

#### Functions Defined

| Function              | Purpose                                             |
|-----------------------|-----------------------------------------------------|
| `toggleSection(id)`   | Opens a section panel, or closes it if already open |
| `addAccount(obj)`     | Appends a new account (with auto-generated `id`)    |
| `addTransaction(obj)` | Prepends a new transaction (with `id` and `date`)   |
| `deleteTransaction(id)` | Removes a transaction by its `id`                |
| `editTransaction(id, updates)` | Merges updates into an existing transaction |

#### Rendering Logic

The component renders:
1. A **title** ("Spending Tracker")
2. **4 action buttons** (mapped from the `ACTION_BOXES` constant) that toggle sections
3. A **section content area** that conditionally renders one of the 4 child components based on `activeSection`

**Key pattern — Conditional Rendering:**
```jsx
{activeSection === "add" && <AddTransaction accounts={accounts} onAdd={addTransaction} />}
{activeSection === "balance" && <CheckBalance accounts={accounts} transactions={transactions} />}
{activeSection === "account" && <CreateAccount onAdd={addAccount} />}
{activeSection === "history" && <PastTransactions ... />}
```
Only the component matching the active section gets mounted. The others are completely unmounted (not just hidden), which means their internal state resets each time.

---

### 4.3 `constants.js` — Shared Constants

```js
export const CURRENCY = "₹";

export const CATEGORIES = [
  "Food & Dining", "Groceries", "Transport", "Shopping",
  "Bills & Utilities", "Entertainment", "Health",
  "Education", "Rent", "Other",
];
```

**What it does:** Centralizes the currency symbol and spending categories so they can be imported by any component that needs them. This avoids duplication and makes updates easy.

**React concept:** This isn't React-specific — it's a good **JavaScript module pattern** for shared constants.

---

### 4.4 `CreateAccount.jsx` — Account Creation Form

#### Props Received

| Prop    | Type     | Passed From | Purpose                          |
|---------|----------|-------------|----------------------------------|
| `onAdd` | Function | `App.jsx`   | Callback to create a new account |

#### State Variables

| State           | Type   | Initial | Purpose                   |
|-----------------|--------|---------|---------------------------|
| `name`          | String | `""`    | Account name input value  |
| `initialAmount` | String | `""`    | Initial deposit input value |

#### How It Works

1. User fills in the account name and (optionally) an initial amount.
2. `handleSave()` validates the name, then calls `onAdd({ name, initialAmount })` — the callback prop from `App.jsx`.
3. `resetForm()` clears both inputs after saving or when "Discard" is clicked.

**React concepts:** Controlled inputs, callback props (child-to-parent communication), form validation.

---

### 4.5 `AddTransaction.jsx` — Debit/Credit Entry Form

#### Props Received

| Prop       | Type     | Passed From | Purpose                                |
|------------|----------|-------------|----------------------------------------|
| `accounts` | Array    | `App.jsx`   | List of accounts to select from        |
| `onAdd`    | Function | `App.jsx`   | Callback to save a new transaction     |

#### State Variables

| State          | Type        | Initial | Purpose                            |
|----------------|-------------|---------|-------------------------------------|
| `type`         | String/null | `null`  | "debit" or "credit"                |
| `amount`       | String      | `""`    | Transaction amount input           |
| `category`     | String      | `""`    | Expense category (debit only)      |
| `receivedFrom` | String      | `""`    | Income source (credit only)        |
| `accountId`    | String      | `""`    | Selected account's ID              |

#### How It Works

1. **Early return pattern:** If `accounts` is empty, shows a hint message instead of the form.
2. User first picks **Debit** or **Credit** via toggle buttons (sets `type` state).
3. Based on `type`, the form conditionally shows either a **Category** dropdown (debit) or a **Received From** text field (credit).
4. On save, validates all required fields, then calls `onAdd(...)` with the transaction data.

**React concepts:** Conditional rendering (based on `type`), controlled form components, early returns, importing constants from a module.

---

### 4.6 `CheckBalance.jsx` — Balance Dashboard

#### Props Received

| Prop           | Type  | Passed From | Purpose                        |
|----------------|-------|-------------|--------------------------------|
| `accounts`     | Array | `App.jsx`   | All deposit accounts           |
| `transactions` | Array | `App.jsx`   | All recorded transactions      |

#### State Variables

| State          | Type    | Initial | Purpose                               |
|----------------|---------|---------|----------------------------------------|
| `showAnalysis` | Boolean | `false` | Toggles the spending analysis panel    |

#### Helper Functions (Derived Data)

| Function                         | What It Computes                                  |
|----------------------------------|--------------------------------------------------|
| `getAccountBalance(id, initial)` | Current balance = initial + credits − debits      |
| `getAccountSpentThisMonth(id)`   | Total debits in the current calendar month        |
| `getStartOfMonthBalance(id, initial)` | Balance as of the 1st of the current month  |

These are **not** stored in state — they're calculated on every render from the `transactions` prop. This is an example of **derived state** (computed values that don't need their own `useState`).

#### Computed Values (outside of functions)

| Variable             | Calculation                                                       |
|----------------------|------------------------------------------------------------------|
| `overallBalance`     | Sum of all account balances                                       |
| `totalSpent`         | Sum of all debit transaction amounts                              |
| `totalCredits`       | Sum of all credit transaction amounts                             |
| `totalInitial`       | Sum of all initial account deposits                               |
| `categoryBreakdown`  | Object mapping each category to its total spend (for bar chart)   |

#### What It Renders

1. A purple **overall balance** banner.
2. A **grid of account cards**, each showing current balance, start-of-month balance, and monthly spend.
3. A **"Spending Analysis"** toggle button that reveals:
   - Summary cards (Total Deposited, Total Spent, Total Remaining)
   - A **category bar chart** showing spending proportions.

**React concepts:** Derived/computed state vs. stored state, toggle patterns with `useState`, dynamic inline styles for bar widths, `.map()` over objects via `Object.entries()`.

---

### 4.7 `PastTransactions.jsx` — Transaction History

#### Props Received

| Prop           | Type     | Passed From | Purpose                               |
|----------------|----------|-------------|---------------------------------------|
| `transactions` | Array    | `App.jsx`   | All transactions to display           |
| `accounts`     | Array    | `App.jsx`   | For looking up account names          |
| `onDelete`     | Function | `App.jsx`   | Callback to delete a transaction      |
| `onEdit`       | Function | `App.jsx`   | Callback to save edited transaction   |

#### State Variables

| State       | Type        | Initial | Purpose                                    |
|-------------|-------------|---------|---------------------------------------------|
| `editingId` | Number/null | `null`  | ID of the transaction currently being edited |
| `editForm`  | Object      | `{}`    | Temporary form data for the edit-in-progress |

#### Helper Functions

| Function                | Purpose                                       |
|------------------------|-----------------------------------------------|
| `getAccountName(id)`   | Looks up the account name by ID               |
| `formatDate(dateStr)`  | Formats ISO date to "18 Mar 2026" style       |
| `startEdit(txn)`       | Begins editing — populates `editForm` state   |
| `saveEdit()`           | Validates, calls `onEdit()`, clears edit state |
| `cancelEdit()`         | Discards the edit-in-progress                 |

#### How It Works

1. Maps over `transactions` array and renders a **card for each transaction**.
2. If a transaction's `id` matches `editingId`, it renders an **inline edit form** instead of the normal card view.
3. Each card shows: type badge (DEBIT/CREDIT), description (category or source), account name, date, amount, and Edit/Delete buttons.
4. Clicking **Edit** calls `startEdit(txn)` which copies the transaction's data into local `editForm` state.
5. The edit form has its own Save/Cancel, which either commits via `onEdit(id, updates)` or discards.

**React concepts:** Inline editing pattern (conditional rendering per list item), object state with `useState`, functional state updates (`setEditForm(f => ({ ...f, key: value }))`), `.map()` with conditional JSX.

---

### 4.8 `index.css` — Global Styles

Sets up:
- **CSS reset** (`box-sizing: border-box`, margin/padding zero)
- **Base font** (Inter from Google Fonts)
- **Body styles** (background color, font smoothing)
- **Root layout** (centered flexbox with padding)

---

### 4.9 `App.css` — Component Styles

A single CSS file containing **all component styles** (608 lines), organized into clearly labelled sections:

| Section               | What It Styles                                        |
|-----------------------|------------------------------------------------------|
| App Layout            | `.app`, `.app-title`                                  |
| Action Boxes          | The 4 navigation buttons with hover/active effects    |
| Section Content       | Cards, slide-down animation, fade-in animation        |
| Type Toggle           | Debit/Credit toggle buttons                           |
| Form Fields           | Input, select, label styles                           |
| Form Actions          | Save/Discard buttons                                  |
| Check Balance         | Balance banner, account cards grid                    |
| Spending Analysis     | Summary items, category bar chart                     |
| Past Transactions     | Transaction cards, badges, inline edit form           |
| Responsive            | Media queries for tablet (768px) and mobile (480px)   |

**CSS Techniques used:**
- **CSS custom properties** (`var(--box-color)`) for dynamic button colors
- **`color-mix()`** for active box-shadow effects
- **CSS Grid** (`grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`) for responsive account cards
- **Flexbox** throughout for layouts
- **CSS animations** (`@keyframes slideDown`, `@keyframes fadeIn`)
- **Media queries** for responsive breakpoints

---

## 5. React Concepts Used

### 5.1 Components

The app uses **function components** exclusively (no class components). There are **5 components** total:

| Component          | Role         | Children Components |
|--------------------|-------------|---------------------|
| `App`              | Root / Smart | CreateAccount, AddTransaction, CheckBalance, PastTransactions |
| `CreateAccount`    | Leaf / Form  | None                |
| `AddTransaction`   | Leaf / Form  | None                |
| `CheckBalance`     | Leaf / Display | None              |
| `PastTransactions` | Leaf / List  | None                |

The architecture follows a **flat hierarchy** — `App` is the single parent managing all state, and the 4 children are direct leaves. There's no deep nesting.

---

### 5.2 Props

Props are how parent components pass data **down** to children. Every child receives exactly what it needs:

```
App
├── CreateAccount      ← { onAdd }
├── AddTransaction     ← { accounts, onAdd }
├── CheckBalance       ← { accounts, transactions }
└── PastTransactions   ← { transactions, accounts, onDelete, onEdit }
```

Props fall into two categories:
1. **Data props** (`accounts`, `transactions`) — arrays to read and display
2. **Callback props** (`onAdd`, `onDelete`, `onEdit`) — functions to call when the child wants to modify parent state

---

### 5.3 State (`useState`)

The app has **10 total `useState` calls** across all components:

| Component          | State Variables                                          | Count |
|--------------------|----------------------------------------------------------|-------|
| `App`              | `accounts`, `transactions`, `activeSection`              | 3     |
| `CreateAccount`    | `name`, `initialAmount`                                  | 2     |
| `AddTransaction`   | `type`, `amount`, `category`, `receivedFrom`, `accountId`| 5     |
| `CheckBalance`     | `showAnalysis`                                           | 1     |
| `PastTransactions` | `editingId`, `editForm`                                  | 2     |

**State placement rule demonstrated:** State that multiple components need lives in `App` (lifted up). State that only one component needs stays local to that component.

---

### 5.4 Side Effects (`useEffect`)

Only `App.jsx` uses `useEffect`, and it has exactly **2 effects**:

```jsx
useEffect(() => {
  localStorage.setItem("st_accounts", JSON.stringify(accounts));
}, [accounts]);

useEffect(() => {
  localStorage.setItem("st_transactions", JSON.stringify(transactions));
}, [transactions]);
```

**How they work:**
- The **dependency array** (`[accounts]`, `[transactions]`) tells React to re-run the effect only when that specific value changes.
- Each time `accounts` or `transactions` is updated, the corresponding effect writes the new value to `localStorage`.
- This creates a **one-way sync**: state → localStorage.

**Why not a single effect?** Separating them ensures that changing `accounts` doesn't unnecessarily re-serialize `transactions`, and vice versa. This is a clean separation of concerns.

---

### 5.5 Conditional Rendering

The app demonstrates **3 patterns** of conditional rendering:

**Pattern 1 — Short-circuit (`&&`)**
```jsx
{activeSection === "add" && <AddTransaction ... />}
```
Renders the component only when the condition is true. When false, nothing is rendered.

**Pattern 2 — Ternary operator**
```jsx
className={`action-box ${activeSection === box.id ? "active" : ""}`}
```
Chooses between two values based on a condition.

**Pattern 3 — Early return**
```jsx
if (accounts.length === 0) {
  return <div className="section-card"><p>No accounts found...</p></div>;
}
```
Returns alternative JSX before the main return, preventing the rest of the component from rendering.

---

### 5.6 List Rendering & Keys

Every list in the app uses `.map()` with a unique `key`:

```jsx
{accounts.map((acc) => (
  <option key={acc.id} value={acc.id}>{acc.name}</option>
))}
```

```jsx
{transactions.map((txn) => (
  <div key={txn.id} className="txn-card">...</div>
))}
```

**Why keys matter:** React uses keys to identify which items changed, were added, or were removed. Using `acc.id` / `txn.id` (stable, unique identifiers) is the correct approach — never use array index as a key for dynamic lists.

---

### 5.7 Controlled Components (Forms)

Every form input in the app is **controlled** — its value comes from React state, and changes go through a state setter:

```jsx
<input
  type="text"
  value={name}                          // Value FROM state
  onChange={(e) => setName(e.target.value)}  // Changes GO TO state
/>
```

This is the standard React pattern for forms. It means React is the "single source of truth" for the input value, enabling validation, programmatic resets, and consistent behavior.

---

### 5.8 Lifting State Up

The app follows the principle of **lifting state up** — shared data lives in the nearest common ancestor:

- `accounts` and `transactions` are needed by multiple children (AddTransaction needs accounts, CheckBalance needs both, etc.), so they live in `App`.
- `type`, `amount`, `category` etc. are only needed inside AddTransaction, so they stay local.
- `editingId` and `editForm` are only needed inside PastTransactions, so they stay local.

This is a core React principle for managing shared state without external libraries.

---

### 5.9 Lazy Initializers

Both `accounts` and `transactions` use **lazy initialization** in `useState`:

```jsx
const [accounts, setAccounts] = useState(() => {
  const saved = localStorage.getItem("st_accounts");
  return saved ? JSON.parse(saved) : [];
});
```

Instead of passing a value directly, a **function** is passed. React calls this function only on the **first render**, avoiding the cost of reading and parsing localStorage on every re-render. This is a performance optimization for expensive initial state computation.

---

### 5.10 Callback Props (Child → Parent Communication)

Since React's data flow is **one-way (parent → child)**, children communicate upward through callback props:

```
User clicks "Save" in CreateAccount
  → calls onAdd({ name, initialAmount })
    → which is actually App's addAccount()
      → which calls setAccounts(prev => [...prev, newAccount])
        → App re-renders
          → new account appears in CheckBalance and AddTransaction dropdowns
```

This pattern is used for all data mutations:
- `CreateAccount` → `onAdd` → `App.addAccount()`
- `AddTransaction` → `onAdd` → `App.addTransaction()`
- `PastTransactions` → `onDelete` → `App.deleteTransaction()`
- `PastTransactions` → `onEdit` → `App.editTransaction()`

---

## 6. Data Flow Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                          App.jsx                                 │
│                                                                  │
│   State: accounts[], transactions[], activeSection               │
│   Effects: sync accounts → localStorage                          │
│            sync transactions → localStorage                      │
│                                                                  │
│   ┌──────────────┬──────────────┬──────────────┬──────────────┐  │
│   │              │              │              │              │  │
│   ▼              ▼              ▼              ▼              │  │
│ CreateAccount  AddTransaction CheckBalance  PastTransactions │  │
│                                                              │  │
│ Props received:                                              │  │
│ - onAdd        - accounts     - accounts    - transactions   │  │
│                - onAdd        - transactions - accounts      │  │
│                                              - onDelete      │  │
│                                              - onEdit        │  │
│                                                              │  │
│ Calls back:                                                  │  │
│ onAdd(acct) ──► addAccount()                                 │  │
│                onAdd(txn) ──► addTransaction()               │  │
│                              onDelete(id) ──► deleteTransaction()│
│                              onEdit(id,u) ──► editTransaction() │
└──────────────────────────────────────────────────────────────────┘
```

---

## 7. State Summary Table

| Component        | Variable        | Type        | Initial         | Updated By         | Purpose                    |
|------------------|-----------------|-------------|-----------------|--------------------|-----------------------------|
| App              | accounts        | Array       | localStorage/[] | addAccount()       | List of deposit accounts    |
| App              | transactions    | Array       | localStorage/[] | add/delete/editTxn | List of all transactions    |
| App              | activeSection   | String/null | null            | toggleSection()    | Active UI panel             |
| CreateAccount    | name            | String      | ""              | onChange handler   | Account name input          |
| CreateAccount    | initialAmount   | String      | ""              | onChange handler   | Initial deposit input       |
| AddTransaction   | type            | String/null | null            | toggle buttons     | "debit" or "credit"         |
| AddTransaction   | amount          | String      | ""              | onChange handler   | Amount input                |
| AddTransaction   | category        | String      | ""              | onChange handler   | Expense category            |
| AddTransaction   | receivedFrom    | String      | ""              | onChange handler   | Credit source               |
| AddTransaction   | accountId       | String      | ""              | onChange handler   | Selected account            |
| CheckBalance     | showAnalysis    | Boolean     | false           | toggle button      | Show/hide analysis panel    |
| PastTransactions | editingId       | Number/null | null            | startEdit/cancel   | Which txn is being edited   |
| PastTransactions | editForm        | Object      | {}              | edit form onChange  | Temp data for editing       |

---

## 8. Props Summary Table

| Component        | Prop           | Type     | From    | Direction     | Purpose                     |
|------------------|----------------|----------|---------|---------------|-----------------------------|
| CreateAccount    | onAdd          | Function | App     | Child → Parent | Create new account          |
| AddTransaction   | accounts       | Array    | App     | Parent → Child | Populate account dropdown   |
| AddTransaction   | onAdd          | Function | App     | Child → Parent | Save new transaction        |
| CheckBalance     | accounts       | Array    | App     | Parent → Child | Calculate balances          |
| CheckBalance     | transactions   | Array    | App     | Parent → Child | Calculate balances & stats  |
| PastTransactions | transactions   | Array    | App     | Parent → Child | Display transaction list    |
| PastTransactions | accounts       | Array    | App     | Parent → Child | Lookup account names        |
| PastTransactions | onDelete       | Function | App     | Child → Parent | Delete a transaction        |
| PastTransactions | onEdit         | Function | App     | Child → Parent | Edit a transaction          |

---

## 9. Key Takeaways

1. **Single source of truth** — All shared data (`accounts`, `transactions`) lives in `App.jsx`. Child components receive it as read-only props and use callback props to request changes.

2. **No external state management needed** — For a small app like this, React's built-in `useState` + prop drilling is perfectly sufficient. Redux, Zustand, or Context API would be overkill here.

3. **localStorage persistence with useEffect** — A simple yet effective pattern: lazy-initialize state from localStorage, then use `useEffect` with a dependency array to write back whenever state changes.

4. **Derived state over stored state** — `CheckBalance` computes balances, totals, and category breakdowns on every render instead of storing them. This avoids sync bugs between stored values and the source data.

5. **Controlled forms** — Every input/select is controlled by React state, giving full control over validation, resets, and data flow.

6. **Component unmounting as a state reset** — Since `activeSection` conditionally mounts/unmounts child components, their local state (form inputs, edit mode) resets automatically when you switch sections. This is a deliberate design choice.

7. **Flat component hierarchy** — A single parent with 4 leaf children. No deep nesting means no "prop drilling" problems and simple mental model.

8. **CSS-only styling** — No CSS-in-JS, no Tailwind, no UI library. Plain CSS with good organization, CSS variables, Grid, Flexbox, animations, and responsive media queries.
