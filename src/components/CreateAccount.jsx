import { useState } from "react";

function CreateAccount({ onAdd }) {
  const [name, setName] = useState("");
  const [initialAmount, setInitialAmount] = useState("");

  function resetForm() {
    setName("");
    setInitialAmount("");
  }

  function handleSave() {
    if (!name.trim()) {
      alert("Please enter an account name");
      return;
    }

    onAdd({
      name: name.trim(),
      initialAmount: parseFloat(initialAmount) || 0,
    });

    resetForm();
  }

  return (
    <div className="section-card">
      <h3 className="section-heading">Create New Deposit Account</h3>

      <div className="form-fields">
        <div className="form-group">
          <label>Account Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='e.g. "SBI Savings", "Cash"'
          />
        </div>

        <div className="form-group">
          <label>Initial Amount</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={initialAmount}
            onChange={(e) => setInitialAmount(e.target.value)}
            placeholder="Enter initial deposit (optional)"
          />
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
    </div>
  );
}

export default CreateAccount;
