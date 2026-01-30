import { useEffect, useState } from "react";

export default function LectureHistory() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("lectureHistory")) || [];
    setHistory(data.reverse());
  }, []);

  return (
    <div style={card}>
      <h2>📚 Lecture History</h2>

      {history.map((item, index) => (
        <p key={index}>
          🕒 {item.time} <br />
          🗣 {item.text}
        </p>
      ))}
    </div>
  );
}

const card = {
  background: "rgba(255,255,255,0.15)",
  padding: "20px",
  borderRadius: "12px",
};
