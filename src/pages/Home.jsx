import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <nav className="navbar">
        <h2 className="logo">NextGen Wealth Studio</h2>
        <div className="nav-links">
          <Link to="/snapshot">Money Snapshot</Link>
          <Link to="/tracks">Tracks Overview</Link>
          <Link to="/studio">Studio Overview</Link>
          <Link to="/strategy">Strategy Tracks</Link>
          <Link to="/simulation">Simulation Lab</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>Your first 5 years of Wealth, built smarter</h1>
        <p>
          A financial decision-making platform designed for young South African
          professionals navigating income, lifestyle choices, and long-term
          investing.
        </p>

        <div className="hero-buttons">
          <Link to="/snapshot" className="btn primary">
            Get Started
          </Link>

          <Link to="/studio" className="btn secondary">
            Try a Simulation
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="card">
          <h3>Money Snapshot</h3>
          <p>
            Understand your income, expenses, and net position in South African
            Rand (ZAR) with a clear financial overview.
          </p>
          <Link to="/snapshot" className="card-link">
            View Snapshot{" "}
          </Link>
        </div>

        <div className="card">
          <h3>Strategy Tracks</h3>
          <p>
            Follow structured financial paths like buying your first property or
            balancing lifestyle with investing.
          </p>
          <Link to="/tracks" className="card-link">
            Explore Tracks
          </Link>
        </div>

        <div className="card">
          <h3>Simulation Lab</h3>
          <p>
            Compare real-world decisions like renting vs buying in Johannesburg
            or financing a car vs investing.
          </p>
          <Link to="/studio" className="card-link">
            Open Simulation Lab
          </Link>
        </div>
      </section>

      <section className="education">
        <h2>Learn as You Build</h2>
        <p>
          Understand key financial concepts like net worth, emergency funds,
          Retirement Annuities (RA), and Tax-Free Savings Accounts (TFSA) as you
          interact with the platform.
        </p>
      </section>

      <section className="context">
        <h2>Built for South Africans</h2>
        <p>
          This platform reflects local realities, including SARS tax structures,
          property prices in Johannesburg, and South African investment options.
        </p>
      </section>

      <section className="call-to-action">
        <h2>Start Your Wealth Journey Today</h2>
        <p>
          Take 5 minutes to set up your Money Snapshot and see exactly where you
          stand.
        </p>
        <Link to="/snapshot" className="btn primary">
          Get Your Money Snapshot
        </Link>
      </section>

      <footer className="footer">
        <p>© 2026 NextGen Wealth Studio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
