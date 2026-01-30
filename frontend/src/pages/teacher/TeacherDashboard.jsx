import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

export default function TeacherDashboard() {
  const [active, setActive] = useState("live");
  const [open, setOpen] = useState(true);

  const [liveLecture, setLiveLecture] = useState("");
  const [isLive, setIsLive] = useState(false);
  const [language, setLanguage] = useState("en-IN");

  const [messages, setMessages] = useState([]);

  const [notices, setNotices] = useState([]);
  const [noticeTitle, setNoticeTitle] = useState("");
  const [noticeMsg, setNoticeMsg] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const recognitionRef = useRef(null);
  const lastTranscriptRef = useRef("");
  const navigate = useNavigate();
  const teacher = JSON.parse(localStorage.getItem("user"));

  /* ✅ COMMON LIVE CHAT KEY */
  const liveKey = "liveClassMessages";

  /* 🔐 Protect Route */
  useEffect(() => {
    if (!teacher || teacher.role !== "teacher") {
      navigate("/login");
      return;
    }
    setNotices(JSON.parse(localStorage.getItem("notices")) || []);
  }, [navigate]);

  /* 🎙️ Speech Recognition */
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = language;

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + " ";
        }
      }

      if (!transcript || transcript === lastTranscriptRef.current) return;
      lastTranscriptRef.current = transcript;

      setLiveLecture((prev) => {
        const updated = (prev + transcript).trim();
        localStorage.setItem(
          "liveLecture",
          JSON.stringify({ text: updated, isLive: true })
        );
        return updated;
      });
    };

    recognition.onend = () => isLive && recognition.start();
    recognitionRef.current = recognition;
  }, [language, isLive]);

  /* 📡 Listen to student messages */
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      const msgs = JSON.parse(localStorage.getItem(liveKey)) || [];
      setMessages(msgs);
    }, 500);

    return () => clearInterval(interval);
  }, [isLive]);

  const startLecture = () => {
    setIsLive(true);
    setLiveLecture("");
    lastTranscriptRef.current = "";
    localStorage.setItem("liveClassMessages", JSON.stringify([]));
    recognitionRef.current.start();
  };

  const stopLecture = () => {
    recognitionRef.current.stop();
    setIsLive(false);
    localStorage.removeItem("liveLecture");
  };

  /* 📢 Notices */
  const addNotice = () => {
    if (!noticeTitle || !noticeMsg) return;

    const updated = [
      {
        title: noticeTitle,
        message: noticeMsg,
        date: new Date().toLocaleString(),
      },
      ...notices,
    ];

    setNotices(updated);
    localStorage.setItem("notices", JSON.stringify(updated));
    setNoticeTitle("");
    setNoticeMsg("");
  };

  const editNotice = (i) => {
    setNoticeTitle(notices[i].title);
    setNoticeMsg(notices[i].message);
    setEditIndex(i);
    setIsEditing(true);
  };

  const updateNotice = () => {
    const updated = [...notices];
    updated[editIndex] = {
      ...updated[editIndex],
      title: noticeTitle,
      message: noticeMsg,
      date: new Date().toLocaleString() + " (Edited)",
    };
    setNotices(updated);
    localStorage.setItem("notices", JSON.stringify(updated));
    setIsEditing(false);
    setNoticeTitle("");
    setNoticeMsg("");
  };

  const deleteNotice = (i) => {
    const updated = notices.filter((_, idx) => idx !== i);
    setNotices(updated);
    localStorage.setItem("notices", JSON.stringify(updated));
  };

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={layout}>
      {/* Sidebar */}
      <div style={{ ...sidebar, width: open ? 220 : 60 }}>
        <h2 style={{ display: open ? "block" : "none" }}>👩‍🏫 Teacher</h2>

        <MenuItem label="🏫 Live Lecture" open={open} active={active === "live"} onClick={() => setActive("live")} />
        <MenuItem label="📢 Notices" open={open} active={active === "notice"} onClick={() => setActive("notice")} />
        <MenuItem label="🚪 Logout" open={open} onClick={logout} />
      </div>

      {/* Main */}
      <div style={main}>
        <div style={header}>
          <button style={toggleBtn} onClick={() => setOpen(!open)}>☰</button>
          <h3>Teacher Dashboard</h3>
          <FaUserCircle size={30} style={{ marginLeft: "auto" }} />
        </div>

        <div style={content}>
          {/* LIVE */}
          {active === "live" && (
            <div style={card}>
              <h3>🏫 Live Lecture</h3>

              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="en-IN">English</option>
                <option value="hi-IN">Hindi</option>
                <option value="mr-IN">Marathi</option>
              </select>

              <div style={{ marginTop: 10 }}>
                <button style={btnGreen} onClick={startLecture} disabled={isLive}>Start</button>
                <button style={btnRed} onClick={stopLecture} disabled={!isLive}>Stop</button>
              </div>

              <div style={{ marginTop: 10 }}>
                <strong>Live Text:</strong>
                <p>{liveLecture || "Waiting..."}</p>
              </div>

              <hr />

              <h4>💬 Student Messages</h4>
              <div style={{ maxHeight: 200, overflowY: "auto" }}>
                {messages.length === 0 ? (
                  <p>No messages yet</p>
                ) : (
                  messages.map((m, i) => (
                    <div key={i} style={studentMsgCard}>
                      <strong>{m.sender}</strong>: {m.text}
                      <div style={{ fontSize: 10 }}>{m.time}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* NOTICE */}
          {active === "notice" && (
            <div style={card}>
              <h3>📢 Notices</h3>

              <input style={input} placeholder="Title" value={noticeTitle} onChange={(e) => setNoticeTitle(e.target.value)} />
              <textarea style={input} placeholder="Message" value={noticeMsg} onChange={(e) => setNoticeMsg(e.target.value)} />

              {isEditing ? (
                <>
                  <button style={btnGreen} onClick={updateNotice}>Update</button>
                  <button style={btnGray} onClick={() => setIsEditing(false)}>Cancel</button>
                </>
              ) : (
                <button style={btn} onClick={addNotice}>Add Notice</button>
              )}

              {notices.map((n, i) => (
                <div key={i} style={noticeCard}>
                  <strong>{n.title}</strong>
                  <p>{n.message}</p>
                  <small>{n.date}</small>
                  <div>
                    <button style={btnGreen} onClick={() => editNotice(i)}>Edit</button>
                    <button style={btnRed} onClick={() => deleteNotice(i)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* Menu Item */
const MenuItem = ({ label, open, active, onClick }) => (
  <div onClick={onClick} style={{ ...menuItem, background: active ? "#2563eb" : "#374151" }}>
    {open ? label : label[0]}
  </div>
);

/* Styles (same as Student) */
const layout = { display: "flex", height: "100vh" };
const sidebar = { background: "#1f2937", color: "#fff", padding: 15 };
const main = { flex: 1, background: "#f3f4f6" };
const header = { background: "#fff", padding: 15, display: "flex", alignItems: "center" };
const toggleBtn = { background: "#2563eb", color: "#fff", border: "none", padding: "6px 10px", borderRadius: 5 };
const content = { padding: 20 };
const card = { background: "#fff", padding: 20, borderRadius: 10 };
const input = { width: "100%", padding: 8, marginBottom: 10 };
const menuItem = { padding: 10, marginTop: 10, borderRadius: 6, cursor: "pointer", textAlign: "center" };
const noticeCard = { background: "#f9fafb", padding: 15, borderRadius: 8, marginTop: 10 };
const studentMsgCard = { background: "#e0f2fe", padding: 8, borderRadius: 6, marginBottom: 6 };

const btn = { background: "#2563eb", color: "#fff", padding: "8px 12px", border: "none", borderRadius: 5 };
const btnGreen = { ...btn, background: "#16a34a", marginRight: 6 };
const btnRed = { ...btn, background: "#dc2626", marginRight: 6 };
const btnGray = { ...btn, background: "#6b7280" };
