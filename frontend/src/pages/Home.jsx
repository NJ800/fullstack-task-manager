import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p style={{ textAlign: "center" }}>
        Login or create an account to continue
      </p>

      <button onClick={() => navigate("/login")}>Login</button>
      <button
        className="link-btn"
        onClick={() => navigate("/register")}
      >
        Create Account
      </button>
    </div>
  );
}

export default Home;
