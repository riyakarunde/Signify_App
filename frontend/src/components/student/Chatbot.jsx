import { useState } from "react";

/* ===================== SIGN LANGUAGE Q&A DATA ===================== */
/* You can extend this list to 150+ questions easily */
const QA_DATA = [
  {
    keywords: ["what is sign language"],
    en: "Sign language is a visual language that uses hand signs, facial expressions, and body movements.",
    hi: "सांकेतिक भाषा एक दृश्य भाषा है जिसमें हाथों के संकेत और चेहरे के भाव होते हैं।",
    mr: "सांकेतिक भाषा ही दृश्य भाषा आहे ज्यात हातांचे संकेत आणि चेहऱ्यावरील भाव वापरले जातात."
  },
  {
    keywords: ["why sign language is important"],
    en: "Sign language helps deaf and mute people communicate easily.",
    hi: "सांकेतिक भाषा मूक-बधिर लोगों के लिए बहुत उपयोगी है।",
    mr: "सांकेतिक भाषा मूक-बधिर लोकांसाठी खूप उपयुक्त आहे."
  },
  {
    keywords: ["sign for hello"],
    en: "The sign for hello is waving your hand.",
    hi: "हैलो का संकेत हाथ हिलाना है।",
    mr: "हॅलो साठी हात हलवण्याचा संकेत वापरतात."
  },
  {
    keywords: ["what is asl"],
    en: "ASL stands for American Sign Language.",
    hi: "ASL का मतलब अमेरिकन साइन लैंग्वेज है।",
    mr: "ASL म्हणजे अमेरिकन सांकेतिक भाषा."
  },
  {
    keywords: ["who uses sign language"],
    en: "Sign language is used by deaf, mute, and hearing-impaired people.",
    hi: "सांकेतिक भाषा मूक-बधिर और श्रवण बाधित लोग उपयोग करते हैं।",
    mr: "सांकेतिक भाषा मूक-बधिर आणि श्रवण अडचण असलेले लोक वापरतात."
  }
];

/* ===================== SUGGESTED QUESTIONS ===================== */
const SUGGESTED_QUESTIONS = [
  "What is sign language?",
  "What is the sign for hello?",
  "Why is sign language important?",
  "What is ISL?",
  "Is sign language universal?"
];

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  /* ===================== VOICE OUTPUT ===================== */
  const speak = (text) => {
    const utter = new SpeechSynthesisUtterance(text);

    if (text.match(/[अ-ह]/)) utter.lang = "hi-IN";
    else utter.lang = "en-US";

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  /* ===================== FIND ANSWER ===================== */
const getAnswer = (question) => {
  const q = question.toLowerCase();

  const found = QA_DATA.find(item =>
    item.keywords.some(k => q.includes(k))
  );

  if (!found) {
    return "Please ask a question related to sign language.\n\n" +
           "कृपया सांकेतिक भाषा से संबंधित प्रश्न पूछें।\n\n" +
           "कृपया सांकेतिक भाषेशी संबंधित प्रश्न विचारा.";
  }

  return `English: ${found.en}\n\nहिंदी: ${found.hi}\n\nमराठी: ${found.mr}`;
};

  /* ===================== SEND MESSAGE ===================== */
 const sendMessage = async (text) => {
  const msg = text || input;
  if (!msg.trim()) return;

  const userMsg = { role: "user", text: msg };
  setMessages((prev) => [...prev, userMsg]);

  const reply = getAnswer(msg); // 👈 local auto-reply

  const botMsg = { role: "bot", text: reply };
  setMessages((prev) => [...prev, botMsg]);

  speak(reply);
  setInput("");
};


  return (
    <div style={styles.container}>
      <h3>🤖 AI Chatbot</h3>

      {/* Suggested Questions */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
  {SUGGESTED_QUESTIONS.slice(0, 5).map((q, i) => (
    <button
      key={i}
      onClick={() => sendMessage(q)}
      style={{
        background: "#e5e7eb",
        border: "none",
        padding: "6px 10px",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      {q}
    </button>
  ))}
</div>


      {/* Chat Box */}
      <div style={styles.chatBox}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={msg.role === "user" ? styles.user : styles.bot}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div style={styles.inputBox}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about sign language..."
        />
        <button onClick={() => sendMessage()}>Send</button>
      </div>
    </div>
  );
}

/* ===================== STYLES ===================== */
const styles = {
  container: {
    maxWidth: "650px",
    margin: "auto",
    padding: "15px",
  },
  chatBox: {
    height: "300px",
    overflowY: "auto",
    background: "#f3f4f6",
    padding: "10px",
    borderRadius: "8px",
  },
  user: {
    textAlign: "right",
    background: "#2563eb",
    color: "#fff",
    padding: "8px",
    margin: "6px",
    borderRadius: "8px",
  },
  bot: {
    textAlign: "left",
    background: "#10b981",
    color: "#fff",
    padding: "8px",
    margin: "6px",
    borderRadius: "8px",
    whiteSpace: "pre-line",
  },
  suggestions: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "10px",
  },
  suggestionBtn: {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#e5e7eb",
  },
  inputBox: {
    display: "flex",
    gap: "5px",
    marginTop: "10px",
  },
};
