import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Message from "../components/Message";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      setType("success");
      setMsg("Login successful");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    } catch (err) {
      setType("error");
      setMsg(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="container">
      <Message text={msg} type={type} />

      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
