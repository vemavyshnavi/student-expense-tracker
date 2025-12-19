import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SetupBudget({ setBudget }) {
  const [amount, setAmount] = useState("");
  const navigate = useNavigate();

  function handleContinue() {
    setBudget(Number(amount));
    navigate("/dashboard");
  }

  return (
    <div style={{ maxWidth: "400px", margin: "60px auto" }}>
      <h2>Set Your Monthly Budget</h2>

      <input
        type="number"
        placeholder="Enter budget amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button
        style={{ width: "100%", padding: "10px" }}
        onClick={handleContinue}
      >
        Continue
      </button>
    </div>
  );
}

export default SetupBudget;
