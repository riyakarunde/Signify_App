import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings({ user }) {
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [profilePic, setProfilePic] = useState(user?.profilePic || "");

  const handleUpdate = () => {
    // Save updated profile locally (or call API)
    const updatedUser = { ...user, name, email, profilePic };
    if (password) updatedUser.password = password; // Update password if entered
    localStorage.setItem("user", JSON.stringify(updatedUser));
    alert("Profile updated successfully!");
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
      localStorage.removeItem("user"); // Or call API to delete
      navigate("/login");
    }
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setProfilePic(reader.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={container}>
      <h3 style={{ textAlign: "center", marginBottom: "20px" }}>Profile Settings</h3>

      {/* Profile Picture */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        {profilePic ? (
          <img src={profilePic} alt="Profile" style={profileImage} />
        ) : (
          <div style={placeholderImage}>No Image</div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={handleProfilePicChange}
          style={{ marginTop: "10px" }}
        />
      </div>

      {/* Form Fields */}
      <div style={formGroup}>
        <label>Name</label>
        <input
          style={inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div style={formGroup}>
        <label>Email</label>
        <input
          style={inputStyle}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div style={formGroup}>
        <label>Password</label>
        <input
          style={inputStyle}
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
        <button style={buttonStyle} onClick={handleUpdate}>
          Update Profile
        </button>
        <button style={{ ...buttonStyle, background: "#ef4444" }} onClick={handleDelete}>
          Delete Account
        </button>
      </div>
    </div>
  );
}

/* ================= Styles ================= */
const container = {
  maxWidth: "500px",
  margin: "0 auto",
  padding: "20px",
  background: "#fff",
  borderRadius: "10px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
};

const formGroup = {
  marginBottom: "15px",
  display: "flex",
  flexDirection: "column",
};

const inputStyle = {
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  marginTop: "5px",
};

const buttonStyle = {
  flex: 1,
  padding: "10px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const profileImage = {
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  objectFit: "cover",
};

const placeholderImage = {
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  background: "#ccc",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#fff",
};
