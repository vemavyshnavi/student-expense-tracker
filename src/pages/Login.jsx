import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: "400px", margin: "60px auto" }}>
      <h2>Welcome to BudgetBuddy</h2>
      <p>Track your spending with zero friction.</p>

      <input
        type="email"
        placeholder="Email (optional)"
        style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
      />

      <button
        style={{ width: "100%", padding: "10px" }}
        onClick={() => navigate("/setup")}
      >
        Continue
      </button>
    </div>
  );
}

export default Login;
