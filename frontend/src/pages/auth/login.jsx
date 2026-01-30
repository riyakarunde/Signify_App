import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secret, setSecret] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (secret === "Riya2003") {
      // Admin login
      localStorage.setItem("user", JSON.stringify({ role: "admin" }));
      navigate("/admin");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      setError("Invalid credentials or not registered");
      return;
    }

    // Save session
    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === "student") navigate("/student");
    if (user.role === "teacher") navigate("/teacher");
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2>🔐 Login</h2>
        {error && <p style={errorStyle}>{error}</p>}

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Admin Secret (only for admin)"
          value={secret}
          onChange={e => setSecret(e.target.value)}
          style={input}
        />

        <button onClick={handleLogin} style={btn}>Login</button>

        <p style={switchText} onClick={() => navigate("/register")}>
          Don't have an account? Register
        </p>
      </div>
    </div>
  );
}

/* ================= Inline CSS ================= */
const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f3f4f6"
};

const card = {
  background: "#fff",
  padding: "30px",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  width: "350px",
  display: "flex",
  flexDirection: "column",
  gap: "10px"
};

const input = {
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  outline: "none",
  marginTop: "5px"
};

const btn = {
  padding: "10px",
  marginTop: "15px",
  border: "none",
  borderRadius: "5px",
  background: "#3b82f6",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "bold"
};

const errorStyle = {
  color: "#ef4444",
  marginBottom: "10px"
};

const switchText = {
  marginTop: "10px",
  color: "#3b82f6",
  cursor: "pointer",
  textAlign: "center"
};
