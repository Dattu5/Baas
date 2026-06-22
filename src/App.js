import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DemoDashboard from "./components/DemoDashboard";
import Documentation from "./components/Documentation";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Documentation />} />
        <Route path="/demo" element={<DemoDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
