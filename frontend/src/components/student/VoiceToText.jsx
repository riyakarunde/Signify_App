import { useEffect, useRef, useState } from "react";

export default function VoiceToText() {
  const [isListening, setIsListening] = useState(false);
  const [language, setLanguage] = useState("en-IN");
  const [finalText, setFinalText] = useState("");
  const [interimText, setInterimText] = useState("");
  const [error, setError] = useState("");

  const recognitionRef = useRef(null);
  const lastFinalRef = useRef("");

  /* ✅ Create recognition ONLY when language changes */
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
      let finalChunk = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalChunk += transcript;
        } else {
          interim += transcript;
        }
      }

      if (finalChunk && finalChunk !== lastFinalRef.current) {
        lastFinalRef.current = finalChunk;
        setFinalText((prev) => (prev + " " + finalChunk).trim());
      }

      setInterimText(interim);
    };

    recognition.onerror = () => {
      setError("Microphone stopped. Click Start again.");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false); // ❌ no auto restart
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [language]);

  /* ▶ START */
  const startListening = () => {
    if (isListening || !recognitionRef.current) return;

    setError("");
    setInterimText("");
    lastFinalRef.current = "";

    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch {
      setError("Microphone already running. Click Stop first.");
    }
  };

  /* ⏹ STOP */
  const stopListening = () => {
    if (!recognitionRef.current) return;

    recognitionRef.current.stop();
    setIsListening(false);
    setInterimText("");
  };

  /* 🧹 CLEAR */
  const clearText = () => {
    setFinalText("");
    setInterimText("");
    lastFinalRef.current = "";
  };

  /* 🌐 LANGUAGE CHANGE */
  const handleLanguageChange = (e) => {
    if (isListening) stopListening();
    setLanguage(e.target.value);
  };

  return (
    <div style={container}>
      <h3>🎤 Voice to Text</h3>

      {/* Language */}
      <div style={row}>
        <label>🌐 Language</label>
        <select value={language} onChange={handleLanguageChange} style={select}>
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
        <button
          style={{
            ...btn,
            background: isListening ? "#9ca3af" : "#16a34a",
            cursor: isListening ? "not-allowed" : "pointer",
          }}
          onClick={startListening}
          disabled={isListening}
        >
          ▶ Start
        </button>

        <button
          style={{
            ...btn,
            background: "#dc2626",
            opacity: isListening ? 1 : 0.5,
          }}
          onClick={stopListening}
          disabled={!isListening}
        >
          ⏹ Stop
        </button>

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
};
