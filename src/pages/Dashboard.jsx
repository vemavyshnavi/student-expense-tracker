import { useState } from "react";

function Dashboard({ budget }) {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = budget - totalSpent;
  const dailySafeSpend = Math.floor(remaining / 30);

  function addExpense() {
    if (!title || !amount) return;

    setExpenses([
      ...expenses,
      { title, amount: Number(amount) }
    ]);

    setTitle("");
    setAmount("");
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h2>Dashboard</h2>

      <p><strong>Monthly Budget:</strong> ₹{budget}</p>
      <p><strong>Total Spent:</strong> ₹{totalSpent}</p>
      <p><strong>Remaining:</strong> ₹{remaining}</p>
      <p><strong>Safe to spend today:</strong> ₹{dailySafeSpend}</p>

      <hr />

      <h3>Add Expense</h3>

      <input
        placeholder="Expense name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
      />

      <button onClick={addExpense} style={{ width: "100%", padding: "10px" }}>
        Add Expense
      </button>

      <hr />

      <h3>Expenses</h3>
      {expenses.length === 0 && <p>No expenses yet.</p>}

      <ul>
        {expenses.map((e, index) => (
          <li key={index}>
            {e.title} — ₹{e.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
