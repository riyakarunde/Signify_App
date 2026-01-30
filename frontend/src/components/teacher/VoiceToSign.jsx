import { useState } from "react";

export default function VoiceToSign() {
  const [text, setText] = useState("");

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript;

      setText(transcript);
      localStorage.setItem("liveLectureText", transcript);

      // SAVE HISTORY
      const history =
        JSON.parse(localStorage.getItem("lectureHistory")) || [];

      history.push({
        text: transcript,
        time: new Date().toLocaleString(),
      });

      localStorage.setItem("lectureHistory", JSON.stringify(history));
    };

    recognition.start();
  };

  return (
    <div style={card}>
      <h2>🎙 Voice to Sign</h2>
      <button style={btn} onClick={startListening}>
        Start Speaking
      </button>
      <p>{text}</p>
    </div>
  );
}

const card = {
  background: "rgba(255,255,255,0.15)",
  padding: "20px",
  borderRadius: "12px",
};

const btn = {
  background: "#2563eb",
  border: "none",
  padding: "10px",
  color: "white",
  borderRadius: "6px",
};
