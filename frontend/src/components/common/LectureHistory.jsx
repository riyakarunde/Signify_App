export default function LectureHistory() {
  const history = JSON.parse(localStorage.getItem("lectureHistory")) || [];

  return (
    <div>
      <h3>📚 Lecture History</h3>

      {history.length === 0 && <p>No lectures yet</p>}

      {history.map((item, index) => (
        <div key={index} style={{ borderBottom: "1px solid #ccc" }}>
          <p><b>{item.time}</b></p>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}
