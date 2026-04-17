import { useState } from "react";
import "./SimulationLab.css";

function SimulationLab() {
  const [rent, setRent] = useState(8000);
  const [price, setPrice] = useState(1000000);
  const [deposit, setDeposit] = useState(10);
  const [interest, setInterest] = useState(10.5);
  const [years, setYears] = useState(20);

  // Calculations
  const loanAmount = price * (1 - deposit / 100);
  const monthlyRate = interest / 100 / 12;
  const months = years * 12;

  const monthlyBond =
    (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, months))) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalBuyCost = monthlyBond * months;
  const totalRentCost = rent * months;

  let recommendation = "";
  if (totalBuyCost < totalRentCost) {
    recommendation = "Buying may be more cost-effective over the long term.";
  } else {
    recommendation = "Renting may be more affordable in this scenario.";
  }

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
    }).format(value);

  return (
    <div className="lab">
      <h1>Simulation Lab</h1>
      <p>Compare renting vs buying in South Africa.</p>

      {/* INPUTS */}
      <div className="inputs">
        <div>
          <label>Monthly Rent</label>
          <input
            type="number"
            value={rent}
            onChange={(e) => setRent(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Property Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Deposit (%)</label>
          <input
            type="number"
            value={deposit}
            onChange={(e) => setDeposit(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Interest Rate (%)</label>
          <input
            type="number"
            value={interest}
            onChange={(e) => setInterest(Number(e.target.value))}
          />
        </div>

        <div>
          <label>Loan Term (Years)</label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
          />
        </div>
      </div>

      {/* RESULTS */}
      <div className="results">
        <div className="card">
          <h3>Monthly Bond</h3>
          <p>{formatCurrency(monthlyBond)}</p>
        </div>

        <div className="card">
          <h3>Total Buy Cost</h3>
          <p>{formatCurrency(totalBuyCost)}</p>
        </div>

        <div className="card">
          <h3>Total Rent Cost</h3>
          <p>{formatCurrency(totalRentCost)}</p>
        </div>
      </div>

      {/* RECOMMENDATION */}
      <div className="recommendation">
        <h3>Insight</h3>
        <p>{recommendation}</p>
      </div>

      {/* EDUCATION */}
      <div className="education">
        <div className="edu-card">
          <h4>What is a Bond?</h4>
          <p>
            A home loan (bond) is money borrowed from a bank to buy property,
            repaid monthly with interest.
          </p>
        </div>

        <div className="edu-card">
          <h4>Interest Rates</h4>
          <p>
            In South Africa, interest rates fluctuate and directly affect your
            monthly bond repayment.
          </p>
        </div>

        <div className="edu-card">
          <h4>Rent vs Buy</h4>
          <p>
            Renting offers flexibility, while buying builds long-term equity.
            The right choice depends on your financial situation.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SimulationLab;
