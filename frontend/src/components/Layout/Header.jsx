export default function Header({ title, onLogout }) {
  return (
    <div style={styles.header}>
      <h3>Teacher Dashboard</h3>
      <button style={styles.logout} onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  header: {
    background: "#fff",
    padding: "15px 25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  logout: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
