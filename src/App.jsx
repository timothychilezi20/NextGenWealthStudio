import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import MoneySnapshot from "./pages/MoneySnapshot";
import TracksOverview from "./pages/tracks/TracksOverview";
import PropertyTrack from "./pages/tracks/PropertyTrack";
import StudioOverview from "./pages/studio/StudioOverview";
import RentVsBuy from "./pages/studio/RentVsBuy";
import StrategyTrack from "./pages/StrategyTrack";
import SimulationLab from "./pages/SimulationLab";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/snapshot" element={<MoneySnapshot />} />
        <Route path="/tracks" element={<TracksOverview />} />
        <Route path="/tracks/property" element={<PropertyTrack />} />
        <Route path="/studio" element={<StudioOverview />} />
        <Route path="/studio/rent-vs-buy" element={<RentVsBuy />} />
        <Route path="/strategy" element={<StrategyTrack />} />
        <Route path="/simulation" element={<SimulationLab />} />
      </Routes>
    </Router>
  );
}

export default App;
