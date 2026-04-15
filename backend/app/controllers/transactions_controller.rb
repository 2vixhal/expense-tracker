class TransactionsController < ApplicationController
  def index
    transactions = Transaction.all.order(date: :desc)
    render json: transactions
  end

  def create
    transaction = Transaction.new(transaction_params)
    transaction.date ||= Time.current

    if transaction.save
      render json: transaction, status: :created
    else
      render json: { errors: transaction.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    transaction = Transaction.find(params[:id])

    if transaction.update(transaction_params)
      render json: transaction
    else
      render json: { errors: transaction.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def destroy
    transaction = Transaction.find(params[:id])
    transaction.destroy
    head :no_content
  end

  private

  def transaction_params
    params.require(:transaction).permit(:transaction_type, :amount, :category, :received_from, :account_id)
  end
end
