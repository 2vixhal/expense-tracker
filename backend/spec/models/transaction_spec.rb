require 'rails_helper'

RSpec.describe Transaction, type: :model do
  let(:account) { create(:account, initial_amount: 1000) }

  describe 'validations' do
    it 'requires transaction_type to be debit or credit' do
      transaction = Transaction.new(account: account, transaction_type: 'invalid', amount: 50)
      expect(transaction).not_to be_valid
      expect(transaction.errors[:transaction_type]).to be_present
    end

    it 'requires amount to be greater than 0' do
      transaction = Transaction.new(account: account, transaction_type: 'debit', amount: 0)
      expect(transaction).not_to be_valid
      expect(transaction.errors[:amount]).to include("must be greater than 0")
    end

    it 'requires category for debit transactions' do
      transaction = Transaction.new(account: account, transaction_type: 'debit', amount: 50)
      expect(transaction).not_to be_valid
      expect(transaction.errors[:category]).to include("can't be blank")
    end

    it 'requires received_from for credit transactions' do
      transaction = Transaction.new(account: account, transaction_type: 'credit', amount: 50)
      expect(transaction).not_to be_valid
      expect(transaction.errors[:received_from]).to include("can't be blank")
    end

    it 'is valid with proper debit attributes' do
      transaction = Transaction.new(
        account: account,
        transaction_type: 'debit',
        amount: 50,
        category: 'Food'
      )
      expect(transaction).to be_valid
    end

    it 'is valid with proper credit attributes' do
      transaction = Transaction.new(
        account: account,
        transaction_type: 'credit',
        amount: 500,
        received_from: 'Salary'
      )
      expect(transaction).to be_valid
    end

    describe 'sufficient_balance validation' do
      it 'prevents debit that exceeds account balance' do
        transaction = Transaction.new(
          account: account,
          transaction_type: 'debit',
          amount: 2000,
          category: 'Food'
        )
        expect(transaction).not_to be_valid
        expect(transaction.errors[:amount]).to include("exceeds available balance (1000.0)")
      end

      it 'allows debit within account balance' do
        transaction = Transaction.new(
          account: account,
          transaction_type: 'debit',
          amount: 500,
          category: 'Food'
        )
        expect(transaction).to be_valid
      end

      it 'allows credit transactions regardless of balance' do
        transaction = Transaction.new(
          account: account,
          transaction_type: 'credit',
          amount: 5000,
          received_from: 'Salary'
        )
        expect(transaction).to be_valid
      end

      it 'considers existing transactions when validating balance' do
        create(:transaction, :debit, account: account, amount: 800)
        transaction = Transaction.new(
          account: account,
          transaction_type: 'debit',
          amount: 300,
          category: 'Food'
        )
        expect(transaction).not_to be_valid
        expect(transaction.errors[:amount]).to include("exceeds available balance (200.0)")
      end

      it 'allows updating existing transaction within new balance' do
        existing = create(:transaction, :debit, account: account, amount: 500)
        existing.amount = 700
        expect(existing).to be_valid
      end

      it 'prevents updating existing transaction beyond new balance' do
        existing = create(:transaction, :debit, account: account, amount: 500)
        existing.amount = 1500
        expect(existing).not_to be_valid
        expect(existing.errors[:amount]).to be_present
      end
    end
  end

  describe 'associations' do
    it 'belongs to an account' do
      transaction = create(:transaction, account: account)
      expect(transaction.account).to eq(account)
    end
  end
end
