puts "Seeding database..."

sbi = Account.create!(name: "SBI Savings", initial_amount: 10000)
cash = Account.create!(name: "Cash", initial_amount: 2000)

Transaction.create!(
  transaction_type: "debit",
  amount: 250,
  category: "Food & Dining",
  account: sbi,
  date: 2.days.ago
)

Transaction.create!(
  transaction_type: "debit",
  amount: 1500,
  category: "Shopping",
  account: sbi,
  date: 1.day.ago
)

Transaction.create!(
  transaction_type: "credit",
  amount: 5000,
  received_from: "Freelance Work",
  account: cash,
  date: Time.current
)

puts "Done! Created #{Account.count} accounts and #{Transaction.count} transactions."
