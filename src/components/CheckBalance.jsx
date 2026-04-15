import { useState, useEffect } from "react";
import { CURRENCY } from "../constants";
import * as api from "../api";

function CheckBalance({ accounts }) {
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [balances, setBalances] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [balancesData, analysisData] = await Promise.all([
          api.fetchBalances(),
          api.fetchAnalysis()
        ]);
        setBalances(balancesData);
        setAnalysis(analysisData);
      } catch (err) {
        console.error("Failed to load balance data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [accounts]);

  if (accounts.length === 0) {
    return (
      <div className="section-card">
        <p className="empty-hint">
          No deposit accounts found. Create an account to start tracking.
        </p>
      </div>
    );
  }

  if (loading || !balances || !analysis) {
    return (
      <div className="section-card">
        <p className="empty-hint">Loading balance data...</p>
      </div>
    );
  }

  return (
    <div className="section-card">
      <div className="overall-balance">
        <span className="label">Overall Balance</span>
        <span className="amount">{CURRENCY}{balances.overall_balance.toFixed(2)}</span>
      </div>

      <div className="accounts-grid">
        {balances.accounts.map((acc) => (
          <div key={acc.id} className="account-card">
            <h4>{acc.name}</h4>
            <div className="account-stat">
              <span>Current Balance</span>
              <strong>{CURRENCY}{acc.current_balance.toFixed(2)}</strong>
            </div>
            <div className="account-stat">
              <span>Start of Month</span>
              <strong>{CURRENCY}{acc.start_of_month_balance.toFixed(2)}</strong>
            </div>
            <div className="account-stat spent">
              <span>Spent This Month</span>
              <strong>-{CURRENCY}{acc.spent_this_month.toFixed(2)}</strong>
            </div>
          </div>
        ))}
      </div>

      <button
        className={`btn-analysis ${showAnalysis ? "active" : ""}`}
        onClick={() => setShowAnalysis((prev) => !prev)}
      >
        {showAnalysis ? "Hide Spending Analysis" : "Spending Analysis"}
      </button>

      {showAnalysis && (
        <div className="analysis-section fade-in">
          <div className="analysis-summary">
            <div className="summary-item">
              <span>Total Deposited</span>
              <strong className="green">
              {CURRENCY}{analysis.total_deposited.toFixed(2)}
              </strong>
            </div>
            <div className="summary-item">
              <span>Total Spent</span>
              <strong className="red">-{CURRENCY}{analysis.total_spent.toFixed(2)}</strong>
            </div>
            <div className="summary-item">
              <span>Total Remaining</span>
              <strong>{CURRENCY}{analysis.overall_balance.toFixed(2)}</strong>
            </div>
          </div>

          {Object.keys(analysis.category_breakdown).length > 0 && (
            <div className="category-breakdown">
              <h4>Spending by Category</h4>
              {Object.entries(analysis.category_breakdown)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, amt]) => (
                  <div key={cat} className="category-row">
                    <span className="cat-name">{cat}</span>
                    <div className="cat-bar-wrapper">
                      <div
                        className="cat-bar"
                        style={{
                          width: `${(amt / analysis.total_spent) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="cat-amount">
                      {CURRENCY}{amt.toFixed(2)}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default CheckBalance;
