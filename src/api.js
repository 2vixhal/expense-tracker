const API_URL = "http://localhost:3000";

async function request(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.errors?.join(", ") || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

// ─── Accounts ───

export async function fetchAccounts() {
  return request(`${API_URL}/accounts`);
}

export async function createAccount(account) {
  return request(`${API_URL}/accounts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ account }),
  });
}

export async function fetchBalances() {
  return request(`${API_URL}/accounts/balances`);
}

export async function fetchAnalysis() {
  return request(`${API_URL}/accounts/analysis`);
}

// ─── Transactions ───

export async function fetchTransactions() {
  return request(`${API_URL}/transactions`);
}

export async function createTransaction(transaction) {
  return request(`${API_URL}/transactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transaction }),
  });
}

export async function updateTransaction(id, transaction) {
  return request(`${API_URL}/transactions/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ transaction }),
  });
}

export async function deleteTransaction(id) {
  return request(`${API_URL}/transactions/${id}`, { method: "DELETE" });
}
