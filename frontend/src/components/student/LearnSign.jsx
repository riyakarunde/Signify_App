import { useState } from "react";
import signDictionary from "../../utils/signDictionary";

export default function LearnSign() {
  const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const numbers = "0123456789".split("");

  const allItems = [...alphabets, ...numbers];

  const [index, setIndex] = useState(null);

  const currentItem = index !== null ? allItems[index] : null;
  const signKey = currentItem?.toLowerCase();

  const nextItem = () => {
    if (index < allItems.length - 1) {
      setIndex(index + 1);
    }
  };

  const prevItem = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <div>
      <h2>📘 Learn Sign Language</h2>

      <h3>🔤 Alphabets</h3>
      <div style={grid}>
        {alphabets.map((char) => (
          <div
            key={char}
            style={card}
            onClick={() => setIndex(allItems.indexOf(char))}
          >
            {char}
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: "25px" }}>🔢 Numbers</h3>
      <div style={grid}>
        {numbers.map((num) => (
          <div
            key={num}
            style={card}
            onClick={() => setIndex(allItems.indexOf(num))}
          >
            {num}
          </div>
        ))}
      </div>

      {/* Sign Preview */}
      {currentItem && signDictionary[signKey] && (
        <div style={preview}>
          <h3>Sign for: {currentItem}</h3>

          <img
            src={signDictionary[signKey]}
            alt={`Sign ${currentItem}`}
            style={signImg}
          />

          <div style={navBtns}>
            <button onClick={prevItem} disabled={index === 0}>
              ⬅ Prev
            </button>
            <button
              onClick={nextItem}
              disabled={index === allItems.length - 1}
            >
              Next ➡
            </button>
          </div>
        </div>
      )}

      {currentItem && !signDictionary[signKey] && (
        <p style={{ color: "red" }}>Sign not available yet.</p>
      )}
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const grid = {
  display: "grid",
   gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))" ,
  gap: "12px",
};

const card = {
  padding: "18px",
  background: "#c7c8c9ff",
  color: "#160f0f",
  borderRadius: "10px",
  textAlign: "center",
  cursor: "pointer",
  fontSize: "20px",
  fontWeight: "bold",
  transition: "transform 0.2s",
};

const preview = {
  marginTop: "30px",
  padding: "20px",
  background: "#fff",
  borderRadius: "10px",
  textAlign: "center",
};

const signImg = {
  width: "200px",
  marginTop: "10px",
};

const navBtns = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: "15px",
};
