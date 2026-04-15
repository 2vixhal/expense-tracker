require 'rails_helper'

RSpec.describe "Transactions API", type: :request do
  let(:account) { create(:account, initial_amount: 1000) }

  describe "GET /transactions" do
    it "returns all transactions ordered by date descending" do
      t1 = create(:transaction, account: account, date: 2.days.ago)
      t2 = create(:transaction, account: account, date: 1.day.ago)

      get '/transactions'

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.length).to eq(2)
      expect(json.first['id']).to eq(t2.id) # Most recent first
    end
  end

  describe "POST /transactions" do
    it "creates a debit transaction with valid params" do
      expect {
        post '/transactions', params: {
          transaction: {
            transaction_type: 'debit',
            amount: 100,
            category: 'Food',
            account_id: account.id
          }
        }
      }.to change(Transaction, :count).by(1)

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['transaction_type']).to eq('debit')
      expect(json['amount']).to eq('100.0')
    end

    it "creates a credit transaction with valid params" do
      expect {
        post '/transactions', params: {
          transaction: {
            transaction_type: 'credit',
            amount: 500,
            received_from: 'Salary',
            account_id: account.id
          }
        }
      }.to change(Transaction, :count).by(1)

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['transaction_type']).to eq('credit')
    end

    it "returns error when debit exceeds balance" do
      post '/transactions', params: {
        transaction: {
          transaction_type: 'debit',
          amount: 2000,
          category: 'Food',
          account_id: account.id
        }
      }

      expect(response).to have_http_status(:unprocessable_entity)
      json = JSON.parse(response.body)
      expect(json['errors']).to be_present
      expect(json['errors'].first).to include('balance')
    end

    it "returns error with invalid params" do
      post '/transactions', params: {
        transaction: {
          transaction_type: 'debit',
          amount: -50,
          account_id: account.id
        }
      }

      expect(response).to have_http_status(:unprocessable_entity)
    end

    it "sets default date if not provided" do
      post '/transactions', params: {
        transaction: {
          transaction_type: 'debit',
          amount: 50,
          category: 'Food',
          account_id: account.id
        }
      }

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['date']).to be_present
    end
  end

  describe "PATCH /transactions/:id" do
    let(:transaction) { create(:transaction, :debit, account: account, amount: 100) }

    it "updates transaction with valid params" do
      patch "/transactions/#{transaction.id}", params: {
        transaction: { amount: 150, category: 'Entertainment' }
      }

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json['amount']).to eq('150.0')
      expect(json['category']).to eq('Entertainment')
    end

    it "returns error when update would exceed balance" do
      create(:transaction, :debit, account: account, amount: 800)

      patch "/transactions/#{transaction.id}", params: {
        transaction: { amount: 500 }
      }

      expect(response).to have_http_status(:unprocessable_entity)
    end
  end

  describe "DELETE /transactions/:id" do
    let!(:transaction) { create(:transaction, account: account) }

    it "deletes the transaction" do
      expect {
        delete "/transactions/#{transaction.id}"
      }.to change(Transaction, :count).by(-1)

      expect(response).to have_http_status(:no_content)
    end
  end
end
