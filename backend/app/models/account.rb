class Account < ApplicationRecord
  has_many :transactions, dependent: :destroy

  validates :name, presence: true
  validates :initial_amount, numericality: { greater_than_or_equal_to: 0 }

  def current_balance
    credits_total = transactions.where(transaction_type: "credit").sum(:amount)
    debits_total = transactions.where(transaction_type: "debit").sum(:amount)
    initial_amount + credits_total - debits_total
  end

  def balance_at_date(date)
    credits = transactions.where(transaction_type: "credit")
                         .where("date < ?", date)
                         .sum(:amount)
    debits = transactions.where(transaction_type: "debit")
                        .where("date < ?", date)
                        .sum(:amount)
    initial_amount + credits - debits
  end

  def spent_this_month
    month_start = Time.current.beginning_of_month
    transactions.where(transaction_type: "debit")
                .where("date >= ?", month_start)
                .sum(:amount)
  end

  def start_of_month_balance
    month_start = Time.current.beginning_of_month
    balance_at_date(month_start)
  end
end
