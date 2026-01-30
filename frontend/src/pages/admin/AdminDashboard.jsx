import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState("users");
  const [open, setOpen] = useState(true);

  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", password: "", role: "student" });
  const [editUserIndex, setEditUserIndex] = useState(null);

  const [notices, setNotices] = useState([]);
  const [noticeTitle, setNoticeTitle] = useState("");
  const [noticeMsg, setNoticeMsg] = useState("");
  const [isEditingNotice, setIsEditingNotice] = useState(false);
  const [editNoticeIndex, setEditNoticeIndex] = useState(null);

  const admin = JSON.parse(localStorage.getItem("user"));

  /* 🔐 Protect Admin */
  useEffect(() => {
    if (!admin || admin.role !== "admin") {
      navigate("/login");
      return;
    }
    setUsers(JSON.parse(localStorage.getItem("users")) || []);
    setNotices(JSON.parse(localStorage.getItem("notices")) || []);
  }, [navigate]);

  /* ================== Users ================== */
  const deleteUser = (email) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    const updated = users.filter((u) => u.email !== email);
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  const addUser = () => {
    if (!newUser.name || !newUser.email || !newUser.password) return alert("Fill all fields!");
    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setNewUser({ name: "", email: "", password: "", role: "student" });
    alert("User added successfully!");
  };

  const editUser = (i) => {
    setEditUserIndex(i);
    setNewUser(users[i]);
    setActive("addUser");
  };

  const updateUser = () => {
    const updated = [...users];
    updated[editUserIndex] = newUser;
    setUsers(updated);
    localStorage.setItem("users", JSON.stringify(updated));
    setNewUser({ name: "", email: "", password: "", role: "student" });
    setEditUserIndex(null);
    setActive("users");
    alert("User updated successfully!");
  };

  /* ================== Notices ================== */
  const addNotice = () => {
    if (!noticeTitle || !noticeMsg) return alert("Fill all fields!");
    const updated = [{ title: noticeTitle, message: noticeMsg, date: new Date().toLocaleString() }, ...notices];
    setNotices(updated);
    localStorage.setItem("notices", JSON.stringify(updated));
    setNoticeTitle("");
    setNoticeMsg("");
  };

  const editNotice = (i) => {
    setNoticeTitle(notices[i].title);
    setNoticeMsg(notices[i].message);
    setEditNoticeIndex(i);
    setIsEditingNotice(true);
  };

  const updateNotice = () => {
    const updated = [...notices];
    updated[editNoticeIndex] = {
      ...updated[editNoticeIndex],
      title: noticeTitle,
      message: noticeMsg,
      date: new Date().toLocaleString() + " (Edited)",
    };
    setNotices(updated);
    localStorage.setItem("notices", JSON.stringify(updated));
    setIsEditingNotice(false);
    setNoticeTitle("");
    setNoticeMsg("");
  };

  /* ================== Activity Logs ================== */
  const getActivityCount = (email) => {
    const data = JSON.parse(localStorage.getItem(`activity_${email}`)) || [];
    return data.length;
  };

  /* ================== Logout ================== */
  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div style={layout}>
      {/* Sidebar */}
      <div style={{ ...sidebar, width: open ? 220 : 60 }}>
        <h2 style={{ display: open ? "block" : "none" }}>🛡️ Admin</h2>
        <MenuItem label="👥 Users" open={open} active={active === "users"} onClick={() => setActive("users")} />
        <MenuItem label="➕ Add New User" open={open} active={active === "addUser"} onClick={() => setActive("addUser")} />
        <MenuItem label="📢 Notices" open={open} active={active === "notices"} onClick={() => setActive("notices")} />
        <MenuItem label="📊 Activity Logs" open={open} active={active === "activity"} onClick={() => setActive("activity")} />
        <MenuItem label="⚙️ Feature Toggles" open={open} active={active === "features"} onClick={() => setActive("features")} />
        <MenuItem label="🚪 Logout" open={open} onClick={logout} />
      </div>

      {/* Main */}
      <div style={main}>
        <div style={header}>
          <button style={toggleBtn} onClick={() => setOpen(!open)}>☰</button>
          <h3>Admin Dashboard</h3>
          <FaUserCircle size={30} style={{ marginLeft: "auto" }} />
        </div>

        <div style={content}>
          {/* Users */}
          {active === "users" && (
            <div style={card}>
              <h3>👥 Users</h3>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Email</th>
                    <th>Actions Logged</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={i}>
                      <td>{u.name}</td>
                      <td>{u.role}</td>
                      <td>{u.email}</td>
                      <td>{getActivityCount(u.email)}</td>
                      <td>
                        <button style={btnGreen} onClick={() => editUser(i)}>Edit</button>
                        <button style={btnRed} onClick={() => deleteUser(u.email)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Add/Edit User */}
          {active === "addUser" && (
            <div style={card}>
              <h3>{editUserIndex !== null ? "✏️ Edit User" : "➕ Add New User"}</h3>
              <input style={input} placeholder="Name" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} />
              <input style={input} placeholder="Email" type="email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} />
              <input style={input} placeholder="Password" type="password" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} />
              <select style={input} value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
              {editUserIndex !== null ? (
                <button style={btnGreen} onClick={updateUser}>Update User</button>
              ) : (
                <button style={btnGreen} onClick={addUser}>Add User</button>
              )}
              <button style={btnGray} onClick={() => { setActive("users"); setEditUserIndex(null); setNewUser({ name: "", email: "", password: "", role: "student" }); }}>Cancel</button>
            </div>
          )}

          {/* Notices */}
          {active === "notices" && (
            <div style={card}>
              <h3>📢 Notices</h3>
              <input style={input} placeholder="Title" value={noticeTitle} onChange={(e) => setNoticeTitle(e.target.value)} />
              <textarea style={input} placeholder="Message" value={noticeMsg} onChange={(e) => setNoticeMsg(e.target.value)} />
              {isEditingNotice ? (
                <>
                  <button style={btnGreen} onClick={updateNotice}>Update</button>
                  <button style={btnGray} onClick={() => setIsEditingNotice(false)}>Cancel</button>
                </>
              ) : (
                <button style={btn} onClick={addNotice}>Add Notice</button>
              )}
              {notices.map((n, i) => (
                <div key={i} style={noticeCard}>
                  <strong>{n.title}</strong>
                  <p>{n.message}</p>
                  <small>{n.date}</small>
                  <div style={{ marginTop: 5 }}>
                    <button style={btnGreen} onClick={() => editNotice(i)}>Edit</button>
                    <button style={btnRed} onClick={() => {
                      const updated = notices.filter((_, idx) => idx !== i);
                      setNotices(updated);
                      localStorage.setItem("notices", JSON.stringify(updated));
                    }}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Activity Logs */}
          {active === "activity" && (
            <div style={card}>
              <h3>📊 Activity Logs</h3>
              {users.map((u, i) => {
                const logs = JSON.parse(localStorage.getItem(`activity_${u.email}`)) || [];
                return (
                  <div key={i} style={noticeCard}>
                    <strong>{u.name} ({u.role})</strong>
                    {logs.length === 0 ? <p>No activity</p> : logs.map((l, j) => (
                      <p key={j}>• {l.action} — {new Date(l.timestamp).toLocaleString()}</p>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          {/* Feature Toggles */}
          {active === "features" && (
            <div style={card}>
              <h3>⚙️ Feature Toggles</h3>
              <p>Enable/Disable features for the application:</p>
              {[
                "Live Class",
                "Sign to Text",
                "Text to Sign",
                "Voice to Text",
                "Learn Signs",
                "Practice Sign",
                "AI Chatbot",
                "Notices",
                "History"
              ].map((f, i) => {
                const key = `feature_${f.replace(/\s+/g, "_")}`;
                const enabled = JSON.parse(localStorage.getItem(key)) ?? true;
                return (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <label>
                      <input type="checkbox" checked={enabled} onChange={(e) => localStorage.setItem(key, JSON.stringify(e.target.checked))} />
                      <span style={{ marginLeft: 8 }}>{f}</span>
                    </label>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================== MenuItem ================== */
const MenuItem = ({ label, open, active, onClick }) => (
  <div onClick={onClick} style={{ ...menuItem, background: active ? "#2563eb" : "#374151" }}>
    {open ? label : label[0]}
  </div>
);

/* ================== Styles ================== */
const layout = { display: "flex", height: "100vh" };
const sidebar = { background: "#1f2937", color: "#fff", padding: 15 };
const main = { flex: 1, background: "#f3f4f6" };
const header = { background: "#fff", padding: 15, display: "flex", alignItems: "center" };
const toggleBtn = { background: "#2563eb", color: "#fff", border: "none", padding: "6px 10px", borderRadius: 5 };
const content = { padding: 20 };
const card = { background: "#fff", padding: 20, borderRadius: 10, marginBottom: 20 };
const input = { width: "100%", padding: 8, marginBottom: 10, borderRadius: 6, border: "1px solid #ccc" };
const menuItem = { padding: 10, marginTop: 10, borderRadius: 6, cursor: "pointer", textAlign: "center" };
const noticeCard = { background: "#f9fafb", padding: 15, borderRadius: 8, marginTop: 10 };
const btn = { background: "#2563eb", color: "#fff", padding: "8px 12px", border: "none", borderRadius: 5, marginRight: 6 };
const btnGreen = { ...btn, background: "#16a34a" };
const btnRed = { ...btn, background: "#dc2626" };
const btnGray = { ...btn, background: "#6b7280" };
