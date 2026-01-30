import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <h1 style={title}>🤟 Signify</h1>
      <p style={subtitle}>Learning Platform for Deaf & Dumb Community</p>

      <button style={btn} onClick={() => navigate("/login")}>
        Login
      </button>

      <button style={{ ...btn, background: "#10b981", marginTop: "15px" }} onClick={() => navigate("/register")}>
        Register
      </button>
    </div>
  );
}

/* ================= Inline CSS ================= */
const container = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  height: "100vh",
  background: "#f3f4f6",
  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
};

const title = {
  fontSize: "48px",
  fontWeight: "bold",
  color: "#3b82f6",
  marginBottom: "10px",
};

const subtitle = {
  fontSize: "20px",
  color: "#6b7280",
  marginBottom: "40px",
};

const btn = {
  padding: "12px 30px",
  fontSize: "16px",
  border: "2px solid black",
  borderRadius: "8px",
  background: "#3b82f6",
  color: "#fff",
  cursor: "pointer",
  fontWeight: "bold",
  transition: "0.2s",
};

btn["hover"] = {
  opacity: 0.8,
};
