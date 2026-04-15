class Transaction < ApplicationRecord
  belongs_to :account

  validates :transaction_type, inclusion: { in: %w[debit credit] }
  validates :amount, numericality: { greater_than: 0 }
  validates :category, presence: true, if: -> { transaction_type == "debit" }
  validates :received_from, presence: true, if: -> { transaction_type == "credit" }
  validate :sufficient_balance, if: -> { transaction_type == "debit" }

  private

  def sufficient_balance
    return unless account && amount

    current_balance = account.current_balance
    # For existing records being updated, add back the old amount
    current_balance += amount_was if persisted?

    if amount > current_balance
      errors.add(:amount, "exceeds available balance (#{current_balance.round(2)})")
    end
  end
end
