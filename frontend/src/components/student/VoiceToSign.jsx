import { useState } from "react";
import signDictionary from "../../utils/signDictionary";

export default function VoiceToSign() {
  const [chars, setChars] = useState([]);

  const startListening = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript.toLowerCase();
      setChars(text.split(""));
    };

    recognition.start();
  };

  return (
    <div>
      <h3>🎤 Voice to Sign (A–Z, 0–9)</h3>

      <button onClick={startListening}>Speak</button>

      <div style={{ display: "flex", flexWrap: "wrap", marginTop: "10px" }}>
        {chars.map((char, i) =>
          signDictionary[char] ? (
            <img key={i} src={signDictionary[char]} width="60" />
          ) : null
        )}
      </div>
    </div>
  );
}
