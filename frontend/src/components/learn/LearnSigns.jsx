import { useState } from "react";
import signDictionary from "../../utils/signDictionary";

export default function LearnSigns() {
  const [search, setSearch] = useState("");

  // Filter signs based on search input
  const filteredSigns = Object.keys(signDictionary).filter((word) =>
    word.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>📚 Learn Signs</h2>

      <input
        type="text"
        placeholder="Search a word..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px", marginBottom: "10px" }}
      />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginTop: "10px",
        }}
      >
        {filteredSigns.length > 0 ? (
          filteredSigns.map((word, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "100px",
                cursor: "pointer",
                border: "1px solid #ccc",
                borderRadius: "8px",
                padding: "5px",
              }}
              title={word}
            >
              <img
                src={signDictionary[word]}
                alt={word}
                width="80"
                height="80"
                style={{ objectFit: "contain" }}
              />
              <span style={{ marginTop: "5px", textAlign: "center" }}>
                {word}
              </span>
            </div>
          ))
        ) : (
          <p>No signs found.</p>
        )}
      </div>
    </div>
  );
}
