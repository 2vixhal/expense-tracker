require 'rails_helper'

RSpec.describe Account, type: :model do
  describe 'validations' do
    it 'requires a name' do
      account = Account.new(initial_amount: 1000)
      expect(account).not_to be_valid
      expect(account.errors[:name]).to include("can't be blank")
    end

    it 'requires initial_amount to be greater than or equal to 0' do
      account = Account.new(name: 'Test', initial_amount: -100)
      expect(account).not_to be_valid
      expect(account.errors[:initial_amount]).to include("must be greater than or equal to 0")
    end

    it 'is valid with valid attributes' do
      account = Account.new(name: 'Savings', initial_amount: 1000)
      expect(account).to be_valid
    end
  end

  describe '#current_balance' do
    let(:account) { create(:account, initial_amount: 1000) }

    it 'returns initial amount when no transactions' do
      expect(account.current_balance).to eq(1000)
    end

    it 'adds credits to balance' do
      create(:transaction, :credit, account: account, amount: 500)
      expect(account.current_balance).to eq(1500)
    end

    it 'subtracts debits from balance' do
      create(:transaction, :debit, account: account, amount: 200)
      expect(account.current_balance).to eq(800)
    end

    it 'calculates balance correctly with multiple transactions' do
      create(:transaction, :credit, account: account, amount: 500)
      create(:transaction, :debit, account: account, amount: 200)
      create(:transaction, :credit, account: account, amount: 300)
      create(:transaction, :debit, account: account, amount: 100)
      expect(account.current_balance).to eq(1500) # 1000 + 500 - 200 + 300 - 100
    end
  end

  describe '#balance_at_date' do
    let(:account) { create(:account, initial_amount: 1000) }

    it 'returns balance before given date' do
      create(:transaction, :credit, account: account, amount: 500, date: 2.days.ago)
      create(:transaction, :debit, account: account, amount: 200, date: 1.day.ago)

      balance = account.balance_at_date(1.day.ago)
      expect(balance).to eq(1500) # 1000 + 500
    end
  end

  describe '#spent_this_month' do
    let(:account) { create(:account, initial_amount: 1000) }

    it 'returns 0 when no debits this month' do
      create(:transaction, :debit, account: account, amount: 100, date: 2.months.ago)
      expect(account.spent_this_month).to eq(0)
    end

    it 'sums debits from current month' do
      create(:transaction, :debit, account: account, amount: 100, date: Time.current)
      create(:transaction, :debit, account: account, amount: 50, date: 5.days.ago)
      create(:transaction, :debit, account: account, amount: 200, date: 2.months.ago)
      expect(account.spent_this_month).to eq(150)
    end
  end

  describe '#start_of_month_balance' do
    let(:account) { create(:account, initial_amount: 1000) }

    it 'returns balance at start of current month' do
      create(:transaction, :credit, account: account, amount: 500, date: 2.months.ago)
      create(:transaction, :debit, account: account, amount: 200, date: 1.month.ago)
      create(:transaction, :debit, account: account, amount: 100, date: 5.days.ago)

      expected = 1000 + 500 - 200 # Should not include this month's transactions
      expect(account.start_of_month_balance).to eq(expected)
    end
  end
end
