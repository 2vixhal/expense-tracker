import { useState, useEffect } from "react";
import AddTransaction from "./components/AddTransaction";
import CheckBalance from "./components/CheckBalance";
import CreateAccount from "./components/CreateAccount";
import PastTransactions from "./components/PastTransactions";
import { useTheme } from "./hooks/useTheme";
import * as api from "./api";
import "./App.css";

const ACTION_BOXES = [
  { id: "add", label: "Add Debit / Credit", color: "#6366f1" },
  { id: "balance", label: "Check Balance", color: "#10b981" },
  { id: "account", label: "Create Account", color: "#f59e0b" },
  { id: "history", label: "Past Transactions", color: "#ef4444" },
];

function App() {
  const { theme, toggleTheme } = useTheme();
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    api.fetchAccounts().then(setAccounts);
    api.fetchTransactions().then(setTransactions);
  }, []);

  function toggleSection(section) {
    setActiveSection((prev) => (prev === section ? null : section));
  }

  async function addAccount(newAccount) {
    try {
      const saved = await api.createAccount({
        name: newAccount.name,
        initial_amount: newAccount.initialAmount,
      });
      setAccounts((prev) => [...prev, saved]);
    } catch (err) {
      alert("Failed to create account: " + err.message);
    }
  }

  async function addTransaction(newTxn) {
    try {
      const saved = await api.createTransaction({
        transaction_type: newTxn.type,
        amount: newTxn.amount,
        category: newTxn.category,
        received_from: newTxn.receivedFrom,
        account_id: newTxn.accountId,
      });
      setTransactions((prev) => [saved, ...prev]);
    } catch (err) {
      alert("Failed to add transaction: " + err.message);
    }
  }

  async function handleDeleteTransaction(id) {
    try {
      await api.deleteTransaction(id);
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert("Failed to delete: " + err.message);
    }
  }

  async function editTransaction(id, updates) {
    try {
      const saved = await api.updateTransaction(id, {
        amount: updates.amount,
        category: updates.category,
        received_from: updates.receivedFrom,
        account_id: updates.accountId,
      });
      setTransactions((prev) =>
        prev.map((t) => (t.id === id ? saved : t))
      );
    } catch (err) {
      alert("Failed to update: " + err.message);
    }
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1 className="app-title">Spending Tracker</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>

      <div className="action-boxes">
        {ACTION_BOXES.map((box) => (
          <button
            key={box.id}
            className={`action-box ${activeSection === box.id ? "active" : ""}`}
            style={{ "--box-color": box.color }}
            onClick={() => toggleSection(box.id)}
          >
            {box.label}
          </button>
        ))}
      </div>

      <div className="section-content">
        {activeSection === "add" && (
          <AddTransaction accounts={accounts} onAdd={addTransaction} />
        )}
        {activeSection === "balance" && (
          <CheckBalance accounts={accounts} />
        )}
        {activeSection === "account" && <CreateAccount onAdd={addAccount} />}
        {activeSection === "history" && (
          <PastTransactions
            transactions={transactions}
            accounts={accounts}
            onDelete={handleDeleteTransaction}
            onEdit={editTransaction}
          />
        )}
      </div>
    </div>
  );
}

export default App;
