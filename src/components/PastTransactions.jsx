import { useState } from "react";
import { CATEGORIES, CURRENCY } from "../constants";

function PastTransactions({ transactions, accounts, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  function getAccountName(accId) {
    const acc = accounts.find((a) => a.id === Number(accId));
    return acc ? acc.name : "Unknown";
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }

  function startEdit(txn) {
    setEditingId(txn.id);
    setEditForm({
      amount: txn.amount,
      category: txn.category || "",
      receivedFrom: txn.received_from || "",
      accountId: txn.account_id,
    });
  }

  function saveEdit() {
    if (!editForm.amount || Number(editForm.amount) <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    onEdit(editingId, {
      amount: parseFloat(editForm.amount),
      category: editForm.category || null,
      receivedFrom: editForm.receivedFrom || null,
      accountId: Number(editForm.accountId),
    });
    setEditingId(null);
    setEditForm({});
  }

  function cancelEdit() {
    setEditingId(null);
    setEditForm({});
  }

  if (transactions.length === 0) {
    return (
      <div className="section-card">
        <p className="empty-hint">
          No transactions yet. Add your first debit or credit to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="section-card">
      <h3 className="section-heading">Transaction History</h3>

      <div className="txn-list">
        {transactions.map((txn) => {
          const isEditing = editingId === txn.id;

          if (isEditing) {
            return (
              <div key={txn.id} className="txn-card editing">
                <div className="txn-edit-form">
                  <div className="form-group">
                    <label>Amount</label>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={editForm.amount}
                      onChange={(e) =>
                        setEditForm((f) => ({ ...f, amount: e.target.value }))
                      }
                    />
                  </div>

                  {txn.transaction_type === "debit" && (
                    <div className="form-group">
                      <label>Category</label>
                      <select
                        value={editForm.category}
                        onChange={(e) =>
                          setEditForm((f) => ({
                            ...f,
                            category: e.target.value,
                          }))
                        }
                      >
                        <option value="">Select</option>
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {txn.transaction_type === "credit" && (
                    <div className="form-group">
                      <label>Received From</label>
                      <input
                        type="text"
                        value={editForm.receivedFrom}
                        onChange={(e) =>
                          setEditForm((f) => ({
                            ...f,
                            receivedFrom: e.target.value,
                          }))
                        }
                      />
                    </div>
                  )}

                  <div className="form-group">
                    <label>Account</label>
                    <select
                      value={editForm.accountId}
                      onChange={(e) =>
                        setEditForm((f) => ({
                          ...f,
                          accountId: e.target.value,
                        }))
                      }
                    >
                      {accounts.map((acc) => (
                        <option key={acc.id} value={acc.id}>
                          {acc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-actions">
                    <button className="btn-discard" onClick={cancelEdit}>
                      Cancel
                    </button>
                    <button className="btn-save" onClick={saveEdit}>
                      Save
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={txn.id}
              className={`txn-card ${txn.transaction_type === "debit" ? "debit" : "credit"}`}
            >
              <div className="txn-left">
                <span className={`txn-badge ${txn.transaction_type}`}>
                  {txn.transaction_type === "debit" ? "DEBIT" : "CREDIT"}
                </span>
                <div className="txn-details">
                  <span className="txn-desc">
                    {txn.transaction_type === "debit"
                      ? txn.category
                      : `From: ${txn.received_from}`}
                  </span>
                  <span className="txn-meta">
                    {getAccountName(txn.account_id)} &middot; {formatDate(txn.date)}
                  </span>
                </div>
              </div>
              <div className="txn-right">
                <span className={`txn-amount ${txn.transaction_type}`}>
                  {txn.transaction_type === "debit" ? "-" : "+"}{CURRENCY}{parseFloat(txn.amount).toFixed(2)}
                </span>
                <div className="txn-actions">
                  <button
                    className="btn-icon edit"
                    onClick={() => startEdit(txn)}
                    title="Edit"
                  >
                    Edit
                  </button>
                  <button
                    className="btn-icon delete"
                    onClick={() => onDelete(txn.id)}
                    title="Delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PastTransactions;
