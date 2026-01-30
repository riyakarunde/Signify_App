import { useEffect, useState } from "react";

export default function Classroom() {
  const [liveText, setLiveText] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const text = localStorage.getItem("liveLectureText") || "";
      setLiveText(text);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={card}>
      <h2>📡 Live Classroom</h2>
      <p>{liveText || "Waiting for teacher..."}</p>
    </div>
  );
}

const card = {
  background: "rgba(255,255,255,0.15)",
  padding: "20px",
  borderRadius: "12px",
};
