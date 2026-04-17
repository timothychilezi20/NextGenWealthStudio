import { use, useState } from "react";
import "../index.css";
import "./MoneySnapshot.css";

function MoneySnapshot() {
  const [salary, setSalary] = useState(25000);
  const [expenses, setExpenses] = useState(15000);

  const netIncome = salary - expenses;

  const savingsRate = salary > 0 ? (netIncome / salary) * 100 : 0;

  let message = "";
  if (savingsRate >= 20) {
    message =
      "You're in a strong financial position. Keep investing consistently.";
  } else if (savingsRate >= 10) {
    message =
      "You're doing okay, but there's room to save more. Consider cutting non-essential expenses.";
  } else {
    message =
      "Your expenses are close to or exceed your income. It's important to review your budget and find ways to reduce spending.";
  }

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
    }).format(value);

  return (
    <div className="snapshot">
      <h1>Money Snapshot</h1>
      <p>Understand your current financial situation at a glance.</p>

      <div className="input-section">
        <div className="input-group">
          <label>Monthly Salary (ZAR):</label>
          <input
            type="number"
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label>Monthly Expenses (ZAR):</label>
          <input
            type="number"
            value={expenses}
            onChange={(e) => setExpenses(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="output-section">
        <div className="card">
          <h3>Net Income</h3>
          <p>{formatCurrency(netIncome)}</p>
        </div>

        <div className="card">
          <h3>Savings Rate</h3>
          <p>{savingsRate.toFixed(1)}%</p>
        </div>
      </div>

      <div className="verdict">
        <h3>Snapshot Insight</h3>
        <p>{message}</p>
      </div>

      <div className="education">
        <div className="edu-card">
          <h4>What is Net Income?</h4>
          <p>
            Net income is the total amount of money you have left after all
            expenses have been deducted from your gross income.
          </p>
        </div>

        <div className="edu-card">
          <h4>What is Savings Rate?</h4>
          <p>
            Savings rate is the percentage of your income that you save. A
            higher savings rate generally indicates better financial health.
          </p>
        </div>

        <div className="edu-card">
          <h4>Why is this important?</h4>
          <p>
            Understanding your net income and savings rate helps you make
            informed decisions about budgeting, investing, and achieving your
            financial goals.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MoneySnapshot;
