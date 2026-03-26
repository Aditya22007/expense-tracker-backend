const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    title: String,
    amount: Number,
    date: String   // ✅ ADDED
});

module.exports = mongoose.model("Expense", expenseSchema);