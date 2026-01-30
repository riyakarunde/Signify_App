export default function Sidebar({ setActive, role }) {
  return (
    <div style={sidebarStyle}>
      <h3>🤟 Signify</h3>
      <p style={{ opacity: 0.7 }}>{role} Dashboard</p>

      {role === "student" && (
        <>
          <Menu
            label="✋ Sign to Text"
            onClick={() => setActive("sign")}
          />

          <Menu
            label="📘 Learn Signs"
            onClick={() => setActive("learn")}
          />

          <Menu
            label="🧠 Practice(Quiz)"
            onClick={() => setActive("practice")}
          />

          <Menu
            label="📜 History"
            onClick={() => setActive("history")}
          />

          <Menu
            label="📝 Text to Sign"
            onClick={() => setActive("text")}
          />

          <Menu
            label="🎤 Voice to Text"
            onClick={() => setActive("voice")}
          />

          <Menu
            label="🏫 Classroom"
            onClick={() => setActive("class")}
          />
        </>
      )}

      {role === "teacher" && (
        <>
          <Menu
            label="🎥 Start Lecture"
            onClick={() => setActive("lecture")}
          />

          <Menu
            label="🗣 Voice to Sign"
            onClick={() => setActive("voice")}
          />

          <Menu
            label="📡 Live Lecture"
            onClick={() => setActive("live")}
          />
        </>
      )}

      <Menu
        label="🚪 Logout"
        onClick={() => alert("Logout logic here")}
      />
    </div>
  );
}

function Menu({ label, onClick }) {
  return (
    <div onClick={onClick} style={menuStyle}>
      {label}
    </div>
  );
}

/* -------- Styles -------- */

const sidebarStyle = {
  width: "220px",
  background: "#222",
  color: "#fff",
  height: "100vh",
  padding: "20px",
};

const menuStyle = {
  cursor: "pointer",
  marginTop: "12px",
  padding: "10px",
  borderRadius: "6px",
  background: "#333",
  transition: "0.3s",
};
