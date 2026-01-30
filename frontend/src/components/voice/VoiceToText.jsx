import { useEffect, useRef, useState } from "react";

export default function VoiceToText() {
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const [finalText, setFinalText] = useState("");
  const [interimText, setInterimText] = useState("");
  const [error, setError] = useState("");

  const recognitionRef = useRef(null);
  const lastFinalRef = useRef("");

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech Recognition not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;

    recognition.onresult = (event) => {
      let interim = "";
      let final = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript;
        } else {
          interim += transcript;
        }
      }

      if (final && final !== lastFinalRef.current) {
        lastFinalRef.current = final;
        setFinalText((prev) => (prev + " " + final).trim());
      }

      setInterimText(interim);
    };

    recognition.onerror = (e) => {
      setError("Microphone error or permission denied");
      setIsListening(false);
    };

    recognition.onend = () => {
      if (isListening) recognition.start();
    };

    recognitionRef.current = recognition;
  }, [language, isListening]);

  const startListening = () => {
    setError("");
    setFinalText("");
    setInterimText("");
    lastFinalRef.current = "";
    setIsListening(true);
    recognitionRef.current.start();
  };

  const stopListening = () => {
    setIsListening(false);
    recognitionRef.current.stop();
    setInterimText("");
  };

  const clearText = () => {
    setFinalText("");
    setInterimText("");
    lastFinalRef.current = "";
  };

  return (
    <div style={container}>
      <h3>🎤 Voice to Text</h3>

      {/* Language */}
      <div style={row}>
        <label>🌐 Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={select}
        >
          <option value="en-IN">English</option>
          <option value="hi-IN">Hindi</option>
          <option value="mr-IN">Marathi</option>
        </select>
      </div>

      {/* Status */}
      <div style={statusBox}>
        Status:{" "}
        <strong style={{ color: isListening ? "green" : "gray" }}>
          {isListening ? "🎙 Listening..." : "Idle"}
        </strong>
      </div>

      {/* Output */}
      <div style={outputBox}>
        <p style={{ color: "#6b7280" }}>{interimText}</p>
        <p>{finalText || "Speak to convert your voice into text..."}</p>
      </div>

      {/* Controls */}
      <div style={controls}>
        {!isListening ? (
          <button style={{ ...btn, background: "#16a34a" }} onClick={startListening}>
            ▶ Start
          </button>
        ) : (
          <button style={{ ...btn, background: "#dc2626" }} onClick={stopListening}>
            ⏹ Stop
          </button>
        )}

        <button style={{ ...btn, background: "#6b7280" }} onClick={clearText}>
          🧹 Clear
        </button>
      </div>

      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
    </div>
  );
}

/* Styles */
const container = {
  maxWidth: 600,
  background: "#fff",
  padding: 20,
  borderRadius: 10,
  boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
};

const row = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  marginBottom: 10,
};

const select = {
  padding: 6,
  borderRadius: 5,
};

const statusBox = {
  marginTop: 10,
  padding: 10,
  background: "#f1f5f9",
  borderRadius: 6,
};

const outputBox = {
  marginTop: 15,
  padding: 15,
  minHeight: 120,
  border: "1px solid #e5e7eb",
  borderRadius: 6,
  background: "#f9fafb",
};

const controls = {
  display: "flex",
  gap: 10,
  marginTop: 15,
};

const btn = {
  padding: "8px 16px",
  border: "none",
  borderRadius: 6,
  color: "#fff",
  cursor: "pointer",
};
