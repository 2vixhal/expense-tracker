require 'rails_helper'

RSpec.describe "Accounts API", type: :request do
  describe "GET /accounts" do
    it "returns all accounts" do
      create(:account, name: "Savings", initial_amount: 1000)
      create(:account, name: "Checking", initial_amount: 500)

      get '/accounts'

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.length).to eq(2)
      expect(json.first['name']).to eq('Savings')
    end

    it "returns empty array when no accounts" do
      get '/accounts'

      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body)).to eq([])
    end
  end

  describe "POST /accounts" do
    it "creates a new account with valid params" do
      expect {
        post '/accounts', params: {
          account: { name: "New Account", initial_amount: 1000 }
        }
      }.to change(Account, :count).by(1)

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['name']).to eq('New Account')
      expect(json['initial_amount']).to eq('1000.0')
    end

    it "returns errors with invalid params" do
      post '/accounts', params: {
        account: { name: "", initial_amount: -100 }
      }

      expect(response).to have_http_status(:unprocessable_entity)
      json = JSON.parse(response.body)
      expect(json['errors']).to be_present
    end
  end

  describe "GET /accounts/balances" do
    let!(:account1) { create(:account, name: "Savings", initial_amount: 1000) }
    let!(:account2) { create(:account, name: "Checking", initial_amount: 500) }

    before do
      create(:transaction, :credit, account: account1, amount: 500)
      create(:transaction, :debit, account: account1, amount: 200)
      create(:transaction, :debit, account: account2, amount: 100)
    end

    it "returns balance data for all accounts" do
      get '/accounts/balances'

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)

      expect(json['accounts'].length).to eq(2)
      expect(json['overall_balance']).to eq(1700.0) # (1000+500-200) + (500-100)

      savings_data = json['accounts'].find { |a| a['name'] == 'Savings' }
      expect(savings_data['current_balance']).to eq(1300.0)
    end
  end

  describe "GET /accounts/analysis" do
    let!(:account) { create(:account, initial_amount: 1000) }

    before do
      create(:transaction, :credit, account: account, amount: 500)
      create(:transaction, :debit, account: account, amount: 200, category: 'Food')
      create(:transaction, :debit, account: account, amount: 100, category: 'Transport')
      create(:transaction, :debit, account: account, amount: 50, category: 'Food')
    end

    it "returns spending analysis data" do
      get '/accounts/analysis'

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)

      expect(json['total_deposited']).to eq(1500.0) # 1000 initial + 500 credit
      expect(json['total_spent']).to eq(350.0) # 200 + 100 + 50
      expect(json['overall_balance']).to eq(1150.0)
      expect(json['category_breakdown']['Food']).to eq(250.0)
      expect(json['category_breakdown']['Transport']).to eq(100.0)
    end
  end
end
