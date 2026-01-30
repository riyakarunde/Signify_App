import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

import LearnSign from "../../components/student/LearnSign";
import TextToSign from "../../components/student/TextToSign";
import VoiceToText from "../../components/student/VoiceToText";
import PracticeSign from "../../components/student/PracticeSign";
import History from "../../components/student/History";
import Chatbot from "../../components/common/Chatbot";

export default function StudentDashboard() {
  const [active, setActive] = useState("learn");
  const [open, setOpen] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  const [liveLecture, setLiveLecture] = useState("");
  const [studentMsg, setStudentMsg] = useState("");
  const [messages, setMessages] = useState([]);
  const [notices, setNotices] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showComingSoon, setShowComingSoon] = useState(false);

  const prevLiveRef = useRef(null);
  const navigate = useNavigate();
  const student = JSON.parse(localStorage.getItem("user"));
  const emailKey = student?.email;

  /* ✅ COMMON LIVE CLASS KEY (IMPORTANT FIX) */
  const liveKey = "liveClassMessages";

  /* Per-student keys */
  const noticeKey = `notices_${emailKey}`;
  const activityKey = `activity_${emailKey}`;

  /* 🔐 Protect Student */
  useEffect(() => {
    if (!student || student.role !== "student") {
      navigate("/login");
      return;
    }

    setNotices(JSON.parse(localStorage.getItem(noticeKey)) || []);
    setMessages(JSON.parse(localStorage.getItem(liveKey)) || []);
    setUnreadCount(
      Number(localStorage.getItem(`unreadNotices_${emailKey}`)) || 0
    );
  }, [navigate]);

  /* 📡 Listen to LIVE LECTURE */
  useEffect(() => {
    const interval = setInterval(() => {
      const liveData = JSON.parse(localStorage.getItem("liveLecture"));
      if (
        liveData &&
        (!prevLiveRef.current ||
          prevLiveRef.current.text !== liveData.text)
      ) {
        setLiveLecture(liveData.text);
        prevLiveRef.current = liveData;
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  /* 📡 Listen to LIVE CHAT messages */
  useEffect(() => {
    if (!liveLecture) return;

    const interval = setInterval(() => {
      const msgs = JSON.parse(localStorage.getItem(liveKey)) || [];
      setMessages(msgs);
    }, 500);

    return () => clearInterval(interval);
  }, [liveLecture]);

  /* 🔔 Reset unread notices */
  useEffect(() => {
    if (active === "notice") {
      localStorage.setItem(`unreadNotices_${emailKey}`, 0);
      setUnreadCount(0);
    }
  }, [active]);

  const isLive = !!liveLecture;

  /* 📊 Track student activity */
  const trackActivity = (feature, action, extraData = {}) => {
    const existing = JSON.parse(localStorage.getItem(activityKey)) || [];
    existing.push({
      feature,
      action,
      timestamp: new Date().toISOString(),
      extraData,
    });
    localStorage.setItem(activityKey, JSON.stringify(existing));
  };

  /* 💬 Send Message */
  const sendMessage = () => {
    if (!isLive || !studentMsg.trim()) return;

    const newMsg = {
      sender: student.name,
      role: "student",
      text: studentMsg,
      time: new Date().toLocaleTimeString(),
    };

    const updated = [
      ...(JSON.parse(localStorage.getItem(liveKey)) || []),
      newMsg,
    ];

    localStorage.setItem(liveKey, JSON.stringify(updated));
    setMessages(updated);
    setStudentMsg("");

    trackActivity("Live Classroom", "Sent Message", { text: newMsg.text });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const features = [
    { key: "learn", label: "📘 Learn Signs" },
    { key: "text", label: "📝 Text to Sign" },
    { key: "voice", label: "🎤 Voice to Text" },
    { key: "sign", label: "🤟 Sign to Text" },
    { key: "practice", label: "🧠 Practice Sign" },
    { key: "class", label: "🏫 Live Classroom" },
    { key: "chatbot", label: "💬 AI Chatbot" },
    { key: "notice", label: "📢 Notices", badge: unreadCount },
    { key: "history", label: "📜 History" },
  ];

  return (
    <div style={layout}>
      {/* Sidebar */}
      <div style={{ ...sidebar, width: open ? 220 : 60 }}>
        <h2 style={{ display: open ? "block" : "none" }}>🎓 Student</h2>

        {features.map((f) => (
          <MenuItem
            key={f.key}
            label={f.label}
            open={open}
            active={active === f.key}
            badge={f.badge}
            onClick={() => {
              if (f.key === "sign") setShowComingSoon(true);
              else {
                setActive(f.key);
                trackActivity("Navigation", `Opened ${f.label}`);
              }
            }}
          />
        ))}

        <MenuItem label="🚪 Logout" open={open} onClick={handleLogout} />
      </div>

      {/* Main */}
      <div style={main}>
        <div style={header}>
          <button style={toggleBtn} onClick={() => setOpen(!open)}>
            ☰
          </button>
          <h3>Student Dashboard</h3>

          <div style={{ marginLeft: "auto", position: "relative" }}>
            <FaUserCircle
              size={32}
              style={{ cursor: "pointer" }}
              onClick={() => setProfileOpen(!profileOpen)}
            />
            {profileOpen && (
              <div style={profileMenu}>
                <strong>{student.name}</strong>
                <p style={{ fontSize: 12 }}>{student.email}</p>
              </div>
            )}
          </div>
        </div>

        <div style={content}>
          {active === "learn" && <LearnSign />}
          {active === "text" && <TextToSign />}
          {active === "voice" && <VoiceToText />}
          {active === "practice" && <PracticeSign />}
          {active === "chatbot" && <Chatbot />}
          {active === "history" && <History />}

          {active === "class" && (
            <div>
              <h3>🏫 Live Classroom</h3>
              <p>
                Status:{" "}
                <strong style={{ color: isLive ? "green" : "red" }}>
                  {isLive ? "LIVE" : "OFF"}
                </strong>
              </p>

              <div style={{ ...card, minHeight: 100 }}>
                {liveLecture || "Waiting for teacher..."}
              </div>

              <h4>💬 Class Chat</h4>
              <div style={{ maxHeight: 200, overflowY: "auto" }}>
                {messages.map((m, i) => (
                  <div key={i} style={studentMsgCard}>
                    <strong>{m.sender}</strong>: {m.text}
                    <div style={{ fontSize: 10 }}>{m.time}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
                <input
                  style={studentInput}
                  disabled={!isLive}
                  placeholder={
                    isLive ? "Type your message..." : "Live class not running"
                  }
                  value={studentMsg}
                  onChange={(e) => setStudentMsg(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button
                  style={{ ...btn, opacity: isLive ? 1 : 0.5 }}
                  disabled={!isLive}
                  onClick={sendMessage}
                >
                  Send
                </button>
              </div>
            </div>
          )}

          {active === "notice" && (
            <div>
              <h3>📢 Notices</h3>
              {notices.length === 0 ? (
                <p>No notices yet</p>
              ) : (
                notices.map((n, i) => (
                  <div key={i} style={noticeCard}>
                    <strong>{n.title}</strong>
                    <p>{n.message}</p>
                    <small>{n.date}</small>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Coming Soon Popup */}
      {showComingSoon && (
        <div style={popupOverlay}>
          <div style={popupBox}>
            <h2>🚀 Coming Soon</h2>
            <p>Sign to Text feature is launching soon.</p>
            <button style={btn} onClick={() => setShowComingSoon(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= MenuItem ================= */
function MenuItem({ label, onClick, active, open, badge }) {
  return (
    <div
      onClick={onClick}
      style={{
        ...menuItem,
        background: active ? "#2563eb" : "#374151",
        position: "relative",
      }}
    >
      {open ? label : label[0]}
      {badge > 0 && <span style={badgeStyle}>{badge}</span>}
    </div>
  );
}

/* ================= Styles ================= */
const layout = { display: "flex", height: "100vh" };
const sidebar = { background: "#1f2937", color: "#fff", padding: 15 };
const main = { flex: 1, background: "#f3f4f6" };
const header = {
  background: "#fff",
  padding: 15,
  display: "flex",
  alignItems: "center",
};
const toggleBtn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "6px 10px",
  borderRadius: 5,
};
const content = { padding: 20 };
const profileMenu = {
  position: "absolute",
  right: 0,
  top: 40,
  background: "#fff",
  padding: 10,
  borderRadius: 6,
};
const card = { padding: 15, borderRadius: 8, marginBottom: 10 };
const noticeCard = {
  background: "#fff",
  padding: 15,
  borderRadius: 8,
  marginBottom: 10,
};
const studentMsgCard = {
  background: "#e0f2fe",
  padding: 8,
  borderRadius: 6,
  marginBottom: 6,
};
const studentInput = {
  flex: 1,
  padding: 8,
  borderRadius: 5,
  border: "1px solid #ccc",
};
const btn = {
  background: "#2563eb",
  color: "#fff",
  padding: "8px 12px",
  border: "none",
  borderRadius: 5,
};
const menuItem = {
  padding: 10,
  marginTop: 10,
  cursor: "pointer",
  borderRadius: 6,
  textAlign: "center",
};
const badgeStyle = {
  position: "absolute",
  top: 6,
  right: 8,
  background: "red",
  color: "#fff",
  fontSize: 10,
  padding: "2px 6px",
  borderRadius: "50%",
};
const popupOverlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};
const popupBox = {
  background: "#fff",
  padding: 25,
  borderRadius: 10,
  textAlign: "center",
  width: 300,
};
