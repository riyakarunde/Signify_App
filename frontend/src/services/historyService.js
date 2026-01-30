export const saveHistory = async (historyData) => {
  const formatted = {
    studentId: historyData.studentId,
    studentName: historyData.studentName,
    moduleUsed: historyData.moduleUsed,
    activity: historyData.activity,
    date: new Date().toLocaleString(),
  };

  try {
    const res = await fetch("http://localhost:5000/api/history/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formatted),
    });

    if (!res.ok) throw new Error("Server error");
  } catch (err) {
    const old = JSON.parse(localStorage.getItem("history")) || [];
    old.push(formatted);
    localStorage.setItem("history", JSON.stringify(old));
  }
};
