import { useState } from "react";

export default function Chatbot() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);

    if (/[अ-ह]/.test(text)) {
      utterance.lang = "hi-IN";
    } else {
      utterance.lang = "en-US";
    }

    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: input }]);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: input }),
      });

      const data = await res.json();

      const botReply = data.answer || "No response";

      setMessages((prev) => [...prev, { role: "bot", text: botReply }]);
      speak(botReply);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Server not responding" },
      ]);
    }

    setInput("");
  };

  return (
    <div style={styles.container}>
      <h3>🤖 AI Chatbot</h3>

      <div style={styles.chatBox}>
        {messages.map((m, i) => (
          <div key={i} style={m.role === "user" ? styles.user : styles.bot}>
            {m.text}
          </div>
        ))}
      </div>

      <div style={styles.inputBox}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask in Hindi / English / Marathi"
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: "500px", margin: "auto" },
  chatBox: {
    height: "300px",
    overflowY: "auto",
    background: "#f3f4f6",
    padding: "10px",
  },
  user: {
    textAlign: "right",
    background: "#2563eb",
    color: "#fff",
    padding: "8px",
    margin: "5px",
    borderRadius: "8px",
  },
  bot: {
    textAlign: "left",
    background: "#10b981",
    color: "#fff",
    padding: "8px",
    margin: "5px",
    borderRadius: "8px",
  },
  inputBox: { display: "flex", gap: "5px", marginTop: "10px" },
};
