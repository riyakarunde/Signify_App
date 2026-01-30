export default function Classroom() {
  const lecture = localStorage.getItem("lectureText");

  return (
    <div>
      <h2>🏫 Classroom</h2>
      <p>{lecture || "No lecture yet"}</p>
    </div>
  );
}
