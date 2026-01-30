import { useEffect, useState } from "react";
import signDictionary from "../../utils/signDictionary";
import { saveHistory } from "../../services/historyService";

export default function PracticeSign() {
  const allSigns = Object.keys(signDictionary);

  const [difficulty, setDifficulty] = useState("");
  const [signs, setSigns] = useState([]);
  const [currentSign, setCurrentSign] = useState("");
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [timer, setTimer] = useState(10);
  const [started, setStarted] = useState(false);

  const student = JSON.parse(localStorage.getItem("user"));

  /* ---------- Shuffle ---------- */
  const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

  /* ---------- Timer ---------- */
  useEffect(() => {
    if (!started) return;

    if (timer === 0) {
      handleWrong();
      return;
    }

    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, started]);

  /* ---------- Start Quiz ---------- */
  const startGame = () => {
    if (!difficulty) return alert("Select difficulty");

    let selected = [];
    if (difficulty === "easy") {
      selected = allSigns.filter((s) => /[a-k]/i.test(s));
    } else if (difficulty === "medium") {
      selected = allSigns.filter(
        (s) => /[a-k]/i.test(s) || /^[1-6]$/.test(s)
      );
    } else {
      selected = allSigns;
    }

    setSigns(shuffleArray(selected));
    setScore(0);
    setAttempts(0);
    setWrongCount(0);
    setStarted(true);
    nextSign(selected);
  };

  /* ---------- Next Sign ---------- */
  const nextSign = (list = signs) => {
    if (list.length === 0) {
      endQuiz();
      return;
    }

    const [next, ...rest] = list;
    setCurrentSign(next);
    setSigns(rest);
    setAnswer("");
    setTimer(10);
  };

  /* ---------- Check Answer ---------- */
  const checkAnswer = () => {
    setAttempts((a) => a + 1);

    if (answer.trim().toLowerCase() === currentSign.toLowerCase()) {
      setScore((s) => s + 1);
    } else {
      setWrongCount((w) => w + 1);
    }

    nextSign();
  };

  /* ---------- Wrong / Timeout ---------- */
  const handleWrong = () => {
    setAttempts((a) => a + 1);
    setWrongCount((w) => w + 1);

    if (wrongCount + 1 >= 3) {
      endQuiz();
    } else {
      nextSign();
    }
  };

  /* ---------- End Quiz ---------- */
  const endQuiz = () => {
    setStarted(false);
    setCurrentSign("");

    saveHistory({
      studentId: student?.id,
      studentName: student?.name,
      moduleUsed: "Practice Sign",
      activity: `Score: ${score}/${attempts}`,
    });

    alert(`Quiz Over!\nScore: ${score}/${attempts}`);
  };

  return (
    <div style={container}>
      <h2>🧠 Practice Sign Quiz</h2>

      {!started && (
        <div style={startBox}>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            style={select}
          >
            <option value="">Select Level</option>
            <option value="easy">Easy (A–K)</option>
            <option value="medium">Medium (A–K + 1–6)</option>
            <option value="hard">Hard (All)</option>
          </select>

          <button onClick={startGame} style={startBtn}>
            ▶ Start
          </button>
        </div>
      )}

      {started && currentSign && (
        <div style={card}>
          <h4>⏱ {timer}s</h4>

          <img
            src={signDictionary[currentSign]}
            alt="sign"
            style={{ width: "170px" }}
          />

          <input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Guess sign"
            style={input}
          />

          <button onClick={checkAnswer} style={btn}>
            Check
          </button>

          <p>⭐ Score: {score}</p>
          <p>🎯 Attempts: {attempts}</p>
          <p>❌ Wrong: {wrongCount}</p>

          <button onClick={endQuiz} style={endBtn}>
            End Quiz
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Styles ---------- */
const container = { textAlign: "center" };
const startBox = { margin: "20px" };
const select = { padding: "10px", marginRight: "10px" };
const startBtn = { padding: "10px", background: "#16a34a", color: "#fff" };
const card = { width: "330px", margin: "auto", background: "#fff", padding: 20 };
const input = { width: "100%", padding: "8px", marginTop: "10px" };
const btn = { width: "100%", padding: "8px", background: "#2563eb", color: "#fff" };
const endBtn = { marginTop: "10px", background: "#ef4444", color: "#fff" };
