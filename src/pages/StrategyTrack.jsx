import { useState } from "react";
import "./StrategyTrack.css";

function StrategyTrack() {
  const [steps, setSteps] = useState([
    {
      id: 1,
      title: "Save for a Deposit",
      description:
        "Aim to save at least 10-20% of the property price for a deposit.",
      completed: false,
    },
    {
      id: 2,
      title: "Improve Credit Score",
      description:
        "Maintain a good credit score to qualify for better mortgage rates.",
      completed: false,
    },
    {
      id: 3,
      title: "Research Properties",
      description:
        "Explore different neighborhoods and property types to find the best fit.",
      completed: false,
    },
    {
      id: 4,
      title: "Get Pre-Approved",
      description:
        "Obtain a mortgage pre-approval to understand your borrowing capacity.",
      completed: false,
    },
    {
      id: 5,
      title: "Make an Offer",
      description: "Negotiate and make an offer on your chosen property.",
      completed: false,
    },
  ]);

  const toggleStep = (id) => {
    setSteps(
      steps.map((step) =>
        step.id === id ? { ...step, completed: !step.completed } : step,
      ),
    );
  };

  const completedSteps = steps.filter((s) => s.completed).length;
  const progress = (completedSteps / steps.length) * 100;

  return (
    <div className="track">
      <h1>First Property Path</h1>
      <p>
        A guided journey to help you buy your first property as young,
        salary-earning South African.
      </p>

      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
      </div>

      <p>{progress.toFixed(0)}% Complete</p>

      {/* MILESTONES */}
      <div className="steps">
        {steps.map((step) => (
          <div key={step.id} className="step-card">
            <input
              type="checkbox"
              checked={step.completed}
              onChange={() => toggleStep(step.id)}
            />
            <h3>{step.title}</h3>
          </div>
        ))}
      </div>

      {/* EDUCATIONAL CONTENT */}
      <div className="education">
        <div className="edu-card">
          <h4>Saving for a Deposit</h4>
          <p>
            In South Africa, most banks require a deposit of 10%–20% of the
            property price. A higher deposit can reduce your monthly bond.
          </p>
        </div>

        <div className="edu-card">
          <h4>Credit Score</h4>
          <p>
            Your credit score affects whether your bond is approved and your
            interest rate. Paying bills on time is crucial.
          </p>
        </div>

        <div className="edu-card">
          <h4>Pre-Approval</h4>
          <p>
            Banks like ABSA assess your income, expenses, and debt to determine
            how much they are willing to lend you.
          </p>
        </div>

        <div className="edu-card">
          <h4>Buying Property</h4>
          <p>
            Once approved, you can make an offer and secure your first home.
            Additional costs include transfer and legal fees.
          </p>
        </div>
      </div>
    </div>
  );
}

export default StrategyTrack;
