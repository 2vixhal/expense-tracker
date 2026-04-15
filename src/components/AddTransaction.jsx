import { useState } from "react";
import { CATEGORIES } from "../constants";

function AddTransaction({ accounts, onAdd }) {
  const [type, setType] = useState(null);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [receivedFrom, setReceivedFrom] = useState("");
  const [accountId, setAccountId] = useState("");

  function resetForm() {
    setType(null);
    setAmount("");
    setCategory("");
    setReceivedFrom("");
    setAccountId("");
  }

  function handleSave() {
    if (!amount || Number(amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    if (!accountId) {
      alert("Please select an account");
      return;
    }
    if (type === "debit" && !category) {
      alert("Please select a category");
      return;
    }
    if (type === "credit" && !receivedFrom.trim()) {
      alert("Please enter who you received from");
      return;
    }

    onAdd({
      type,
      amount: parseFloat(amount),
      category: type === "debit" ? category : null,
      receivedFrom: type === "credit" ? receivedFrom.trim() : null,
      accountId: Number(accountId),
    });

    resetForm();
  }

  if (accounts.length === 0) {
    return (
      <div className="section-card">
        <p className="empty-hint">
          No deposit accounts found. Please create a deposit account first using
          the <strong>Create Account</strong> button above.
        </p>
      </div>
    );
  }

  return (
    <div className="section-card">
      <div className="type-toggle">
        <button
          className={`toggle-btn debit ${type === "debit" ? "active" : ""}`}
          onClick={() => setType("debit")}
        >
          Debit
        </button>
        <button
          className={`toggle-btn credit ${type === "credit" ? "active" : ""}`}
          onClick={() => setType("credit")}
        >
          Credit
        </button>
      </div>

      {type && (
        <div className="form-fields fade-in">
          <div className="form-group">
            <label>Amount</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>

          {type === "debit" && (
            <div className="form-group">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}

          {type === "credit" && (
            <div className="form-group">
              <label>Received From</label>
              <input
                type="text"
                value={receivedFrom}
                onChange={(e) => setReceivedFrom(e.target.value)}
                placeholder="Enter source"
              />
            </div>
          )}

          <div className="form-group">
            <label>Account</label>
            <select
              value={accountId}
              onChange={(e) => setAccountId(e.target.value)}
            >
              <option value="">Select account</option>
              {accounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button className="btn-discard" onClick={resetForm}>
              Discard
            </button>
            <button className="btn-save" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddTransaction;
