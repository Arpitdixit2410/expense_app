const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  title: String,
  amount: Number,
  category: String,
  date: Date
});

module.exports = mongoose.model("Expense", ExpenseSchema);
