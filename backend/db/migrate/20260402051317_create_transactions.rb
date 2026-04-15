class CreateTransactions < ActiveRecord::Migration[8.1]
  def change
    create_table :transactions do |t|
      t.string :transaction_type
      t.decimal :amount
      t.string :category
      t.string :received_from
      t.datetime :date
      t.references :account, null: false, foreign_key: true

      t.timestamps
    end
  end
end
