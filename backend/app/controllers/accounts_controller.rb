class AccountsController < ApplicationController
  def index
    accounts = Account.all.order(created_at: :asc)
    render json: accounts
  end

  def create
    account = Account.new(account_params)

    if account.save
      render json: account, status: :created
    else
      render json: { errors: account.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def balances
    accounts = Account.all.order(created_at: :asc)

    balances_data = accounts.map do |account|
      {
        id: account.id,
        name: account.name,
        initial_amount: account.initial_amount,
        current_balance: account.current_balance,
        start_of_month_balance: account.start_of_month_balance,
        spent_this_month: account.spent_this_month
      }
    end

    overall_balance = accounts.sum { |acc| acc.current_balance }

    render json: {
      accounts: balances_data,
      overall_balance: overall_balance
    }
  end

  def analysis
    transactions = Transaction.all
    accounts = Account.all

    total_initial = accounts.sum(:initial_amount)
    total_credits = transactions.where(transaction_type: "credit").sum(:amount)
    total_debits = transactions.where(transaction_type: "debit").sum(:amount)
    overall_balance = accounts.sum { |acc| acc.current_balance }

    category_breakdown = transactions
      .where(transaction_type: "debit")
      .group(:category)
      .sum(:amount)
      .transform_keys { |k| k || "Other" }

    render json: {
      total_deposited: total_initial + total_credits,
      total_spent: total_debits,
      overall_balance: overall_balance,
      category_breakdown: category_breakdown
    }
  end

  private

  def account_params
    params.require(:account).permit(:name, :initial_amount)
  end
end
