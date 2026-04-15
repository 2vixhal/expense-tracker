FactoryBot.define do
  factory :account do
    sequence(:name) { |n| "Account #{n}" }
    initial_amount { 1000.0 }
  end
end
