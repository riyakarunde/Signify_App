export default function LiveLecture() {
  return (
    <div style={styles.card}>
      <h2>🎥 Live Lecture</h2>
      <p>Status: <b>Offline</b></p>
      <button style={styles.button}>Start Lecture</button>
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(255,255,255,0.15)",
    padding: "20px",
    borderRadius: "12px",
  },
  button: {
    background: "#22c55e",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
  },
};
