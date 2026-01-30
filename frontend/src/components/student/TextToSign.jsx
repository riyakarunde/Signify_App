import { useState } from "react";
import signs from "../../utils/signDictionary";

export default function TextToSign({ onConvert }) {
  const [input, setInput] = useState("");
  const [text, setText] = useState("");

  const convert = () => {
    if (!input.trim()) return;
    setText(input);
    onConvert?.(input); // 🔥 saves history
  };

  return (
    <div style={card}>
      <h2>📝 Text to Sign</h2>

      <input
        placeholder="Enter text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={inputStyle}
      />

      <button onClick={convert} style={btn}>Convert</button>

      <div style={signRow}>
        {text.split("").map((char, index) => {
          if (char === " ") return <div key={index} style={{ width: 20 }} />;
          const key = char.toLowerCase();
          return signs[key] ? (
            <img key={index} src={signs[key]} alt={char} width="60" />
          ) : null;
        })}
      </div>
    </div>
  );
}

const card = { background: "#fff", padding: 20, borderRadius: 10 };
const signRow = { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 15 };
const inputStyle = { padding: 8, width: "60%" };
const btn = { marginLeft: 10, padding: "8px 14px" };
