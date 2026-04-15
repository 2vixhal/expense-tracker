FactoryBot.define do
  factory :transaction do
    association :account
    transaction_type { "debit" }
    amount { 50.0 }
    category { "Food" }
    received_from { nil }
    date { Time.current }

    trait :credit do
      transaction_type { "credit" }
      category { nil }
      received_from { "Salary" }
    end

    trait :debit do
      transaction_type { "debit" }
      category { "Food" }
      received_from { nil }
    end
  end
end
