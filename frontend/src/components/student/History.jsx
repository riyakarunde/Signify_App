import { useEffect, useState } from "react";

export default function History() {
  const student = JSON.parse(localStorage.getItem("user"));
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const allHistory = JSON.parse(localStorage.getItem("history")) || [];
    const filtered = allHistory.filter(
      (h) => h.studentId === student.id
    );
    setHistory(filtered.reverse());
  }, []);

  return (
    <div>
      <h2>📜 Activity History</h2>

      {history.length === 0 && <p>No activity recorded yet.</p>}

      {history.map((item, index) => (
        <div key={index} style={card}>
          <p><b>📌 Module:</b> {item.moduleUsed}</p>
          <p><b>📝 Activity:</b> {item.activity}</p>
          <p><b>🕒 Date:</b> {item.date}</p>
        </div>
      ))}
    </div>
  );
}

const card = {
  background: "#fff",
  padding: "14px",
  marginTop: "12px",
  borderRadius: "8px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
};
