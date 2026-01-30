export default function ComingSoonPopup({ feature, onClose }) {
  return (
    <div style={overlay}>
      <div style={popup}>
        <h2>🚧 Coming Soon</h2>
        <p>{feature} feature is under development.</p>
        <button style={btn} onClick={onClose}>OK</button>
      </div>
    </div>
  );
}

/* styles */
const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  height: "100vh",
  width: "100vw",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 999
};

const popup = {
  background: "#fff",
  padding: "25px",
  borderRadius: "10px",
  width: "300px",
  textAlign: "center"
};

const btn = {
  marginTop: "15px",
  padding: "8px 16px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};
