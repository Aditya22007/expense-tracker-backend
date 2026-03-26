const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ UPDATED MongoDB Connection (Atlas)
mongoose.connect("mongodb+srv://adityaparmar2203_db_user:hAFBuVmyw3Syhab4@cluster0.gap6gjn.mongodb.net/expenseDB?retryWrites=true&w=majority")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ DB Error:", err));

// Schema
const ExpenseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    }
});

const Expense = mongoose.model("Expense", ExpenseSchema);

// ➕ Add Expense
app.post("/add", async (req, res) => {
    try {
        const { title, amount, date } = req.body;

        if (!title || !amount || !date) {
            return res.status(400).json({ message: "All fields required" });
        }

        const newExpense = new Expense({
            title,
            amount,
            date
        });

        await newExpense.save();

        res.json({ message: "Expense Added" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 📥 Get All Expenses
app.get("/get", async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ date: -1 });
        res.json(expenses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ❌ Delete Expense
app.delete("/delete/:id", async (req, res) => {
    try {
        await Expense.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 🟢 Test Route
app.get("/", (req, res) => {
    res.send("API is working 🚀");
});

// Start Server
app.listen(5000, () => {
    console.log("🚀 Server running on port 5000");
});