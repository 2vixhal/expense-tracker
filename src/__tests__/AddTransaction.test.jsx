import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTransaction from '../components/AddTransaction';

describe('AddTransaction Component', () => {
  const mockAccounts = [
    { id: 1, name: 'Savings', initial_amount: 1000 },
    { id: 2, name: 'Checking', initial_amount: 500 },
  ];

  it('renders empty state when no accounts exist', () => {
    render(<AddTransaction accounts={[]} onAdd={vi.fn()} />);
    expect(screen.getByText(/No deposit accounts found/i)).toBeInTheDocument();
  });

  it('renders transaction type toggle buttons', () => {
    render(<AddTransaction accounts={mockAccounts} onAdd={vi.fn()} />);
    expect(screen.getByText('Debit')).toBeInTheDocument();
    expect(screen.getByText('Credit')).toBeInTheDocument();
  });

  it('shows form fields when debit is selected', () => {
    render(<AddTransaction accounts={mockAccounts} onAdd={vi.fn()} />);
    fireEvent.click(screen.getByText('Debit'));

    expect(screen.getByPlaceholderText('Enter amount')).toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('Account')).toBeInTheDocument();
  });

  it('shows form fields when credit is selected', () => {
    render(<AddTransaction accounts={mockAccounts} onAdd={vi.fn()} />);
    fireEvent.click(screen.getByText('Credit'));

    expect(screen.getByPlaceholderText('Enter amount')).toBeInTheDocument();
    expect(screen.getByText('Received From')).toBeInTheDocument();
    expect(screen.getByText('Account')).toBeInTheDocument();
  });

  it('validates amount before submission', () => {
    const mockOnAdd = vi.fn();
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

    render(<AddTransaction accounts={mockAccounts} onAdd={mockOnAdd} />);
    fireEvent.click(screen.getByText('Debit'));
    fireEvent.click(screen.getByText('Save'));

    expect(alertSpy).toHaveBeenCalledWith('Please enter a valid amount');
    expect(mockOnAdd).not.toHaveBeenCalled();

    alertSpy.mockRestore();
  });

  it('calls onAdd with correct data for debit transaction', () => {
    const mockOnAdd = vi.fn();
    render(<AddTransaction accounts={mockAccounts} onAdd={mockOnAdd} />);

    fireEvent.click(screen.getByText('Debit'));
    fireEvent.change(screen.getByPlaceholderText('Enter amount'), {
      target: { value: '100' },
    });

    const categorySelect = screen.getByRole('combobox', { name: /category/i });
    fireEvent.change(categorySelect, { target: { value: 'Food' } });

    const accountSelect = screen.getByRole('combobox', { name: /account/i });
    fireEvent.change(accountSelect, { target: { value: '1' } });

    fireEvent.click(screen.getByText('Save'));

    expect(mockOnAdd).toHaveBeenCalledWith({
      type: 'debit',
      amount: 100,
      category: 'Food',
      receivedFrom: null,
      accountId: 1,
    });
  });

  it('calls onAdd with correct data for credit transaction', () => {
    const mockOnAdd = vi.fn();
    render(<AddTransaction accounts={mockAccounts} onAdd={mockOnAdd} />);

    fireEvent.click(screen.getByText('Credit'));
    fireEvent.change(screen.getByPlaceholderText('Enter amount'), {
      target: { value: '500' },
    });
    fireEvent.change(screen.getByPlaceholderText('Enter source'), {
      target: { value: 'Salary' },
    });

    const accountSelect = screen.getByRole('combobox');
    fireEvent.change(accountSelect, { target: { value: '2' } });

    fireEvent.click(screen.getByText('Save'));

    expect(mockOnAdd).toHaveBeenCalledWith({
      type: 'credit',
      amount: 500,
      category: null,
      receivedFrom: 'Salary',
      accountId: 2,
    });
  });

  it('resets form after successful submission', () => {
    const mockOnAdd = vi.fn();
    render(<AddTransaction accounts={mockAccounts} onAdd={mockOnAdd} />);

    fireEvent.click(screen.getByText('Debit'));
    fireEvent.change(screen.getByPlaceholderText('Enter amount'), {
      target: { value: '100' },
    });

    const categorySelect = screen.getByRole('combobox', { name: /category/i });
    fireEvent.change(categorySelect, { target: { value: 'Food' } });

    const accountSelect = screen.getByRole('combobox', { name: /account/i });
    fireEvent.change(accountSelect, { target: { value: '1' } });

    fireEvent.click(screen.getByText('Save'));

    expect(screen.queryByPlaceholderText('Enter amount')).not.toBeInTheDocument();
  });

  it('resets form when discard is clicked', () => {
    render(<AddTransaction accounts={mockAccounts} onAdd={vi.fn()} />);

    fireEvent.click(screen.getByText('Debit'));
    expect(screen.getByPlaceholderText('Enter amount')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Discard'));
    expect(screen.queryByPlaceholderText('Enter amount')).not.toBeInTheDocument();
  });
});
