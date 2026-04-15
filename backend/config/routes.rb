Rails.application.routes.draw do
  resources :accounts, only: [:index, :create] do
    collection do
      get :balances
      get :analysis
    end
  end
  resources :transactions, only: [:index, :create, :update, :destroy]

  get "up" => "rails/health#show", as: :rails_health_check
end
