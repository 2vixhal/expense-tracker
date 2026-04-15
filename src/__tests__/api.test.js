import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as api from '../api';

global.fetch = vi.fn();

describe('API Functions', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  describe('fetchAccounts', () => {
    it('fetches accounts from API', async () => {
      const mockAccounts = [
        { id: 1, name: 'Savings', initial_amount: 1000 },
      ];

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAccounts,
      });

      const result = await api.fetchAccounts();
      expect(result).toEqual(mockAccounts);
      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/accounts', undefined);
    });
  });

  describe('createAccount', () => {
    it('posts new account to API', async () => {
      const newAccount = { name: 'Checking', initial_amount: 500 };
      const mockResponse = { id: 2, ...newAccount };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await api.createAccount(newAccount);
      expect(result).toEqual(mockResponse);
      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/accounts',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        })
      );
    });
  });

  describe('fetchBalances', () => {
    it('fetches balance data from API', async () => {
      const mockBalances = {
        accounts: [{ id: 1, current_balance: 1000 }],
        overall_balance: 1000,
      };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockBalances,
      });

      const result = await api.fetchBalances();
      expect(result).toEqual(mockBalances);
      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/accounts/balances', undefined);
    });
  });

  describe('fetchAnalysis', () => {
    it('fetches analysis data from API', async () => {
      const mockAnalysis = {
        total_deposited: 1000,
        total_spent: 200,
        overall_balance: 800,
        category_breakdown: { Food: 100, Transport: 100 },
      };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockAnalysis,
      });

      const result = await api.fetchAnalysis();
      expect(result).toEqual(mockAnalysis);
      expect(fetch).toHaveBeenCalledWith('http://localhost:3000/accounts/analysis', undefined);
    });
  });

  describe('createTransaction', () => {
    it('posts new transaction to API', async () => {
      const newTransaction = {
        transaction_type: 'debit',
        amount: 100,
        category: 'Food',
        account_id: 1,
      };
      const mockResponse = { id: 1, ...newTransaction };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await api.createTransaction(newTransaction);
      expect(result).toEqual(mockResponse);
    });
  });

  describe('updateTransaction', () => {
    it('patches transaction in API', async () => {
      const updates = { amount: 150 };
      const mockResponse = { id: 1, amount: 150 };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await api.updateTransaction(1, updates);
      expect(result).toEqual(mockResponse);
      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/transactions/1',
        expect.objectContaining({ method: 'PATCH' })
      );
    });
  });

  describe('deleteTransaction', () => {
    it('deletes transaction from API', async () => {
      fetch.mockResolvedValueOnce({
        ok: true,
        status: 204,
      });

      const result = await api.deleteTransaction(1);
      expect(result).toBeNull();
      expect(fetch).toHaveBeenCalledWith(
        'http://localhost:3000/transactions/1',
        expect.objectContaining({ method: 'DELETE' })
      );
    });
  });

  describe('error handling', () => {
    it('throws error when response is not ok', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 422,
        json: async () => ({ errors: ['Invalid amount'] }),
      });

      await expect(api.fetchAccounts()).rejects.toThrow('Invalid amount');
    });

    it('throws generic error when no error message in response', async () => {
      fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({}),
      });

      await expect(api.fetchAccounts()).rejects.toThrow('Request failed: 500');
    });
  });
});
