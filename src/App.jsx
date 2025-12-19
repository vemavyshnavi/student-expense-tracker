import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import SetupBudget from "./pages/SetupBudget";
import Dashboard from "./pages/Dashboard";

function App() {
  const [budget, setBudget] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/setup"
          element={<SetupBudget setBudget={setBudget} />}
        />
        <Route
          path="/dashboard"
          element={<Dashboard budget={budget} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
