import signDictionary from "../../utils/signDictionary";
import { useEffect, useState } from "react";

export default function TextToSign() {
  const [signs, setSigns] = useState([]);

  useEffect(() => {
    const lecture = localStorage.getItem("lectureText");
    if (!lecture) return;

    const words = lecture.toLowerCase().split(" ");
    const result = words.map((word) => signDictionary[word]);
    setSigns(result);
  }, []);

  const convertToSign = () => {
    if (!input) return;

    const words = input.toLowerCase().trim().split(" ");
    const result = words.map((word) => signDictionary[word]);
    setSigns(result);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>✍️ Text to Sign</h3>

      <input
        type="text"
        placeholder="Type text (hello yes no)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={convertToSign}>Convert</button>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        {signs.map((sign, index) =>
          sign ? (
            <img key={index} src={sign} alt="sign" width="80" />
          ) : (
            <span key={index}>❓</span>
          )
        )}
      </div>
    </div>
  );
}