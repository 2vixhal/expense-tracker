class CreateAccounts < ActiveRecord::Migration[8.1]
  def change
    create_table :accounts do |t|
      t.string :name
      t.decimal :initial_amount

      t.timestamps
    end
  end
end
