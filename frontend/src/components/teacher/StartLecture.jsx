import { useState } from "react";

export default function StartLecture() {
  const [lecture, setLecture] = useState("");

  const startLecture = () => {
    localStorage.setItem("currentLecture", lecture);

    const history = JSON.parse(localStorage.getItem("lectures")) || [];
    history.push(lecture);
    localStorage.setItem("lectures", JSON.stringify(history));

    alert("Lecture sent to students");
  };

  return (
    <div>
      <h3>🎥 Start Lecture</h3>

      <textarea
        rows="4"
        placeholder="Enter lecture text..."
        onChange={(e) => setLecture(e.target.value)}
      />

      <br /><br />
      <button onClick={startLecture}>Start Lecture</button>
    </div>
  );
}
