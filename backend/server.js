import express from "express";
import http from "http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";

import authRoutes from "./routes/auth.js";
import noticeRoutes from "./routes/notice.js";

dotenv.config();

// 1️⃣ Create app FIRST ✅
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

// 2️⃣ Middlewares ✅
app.use(cors());
app.use(express.json());
app.use(morgan("dev")); // ✅ NOW it works

// 3️⃣ Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Frontend ↔ Backend ↔ DB READY 🚀" });
});

// 4️⃣ Routes
app.use("/api/auth", authRoutes);
app.use("/api/notices", noticeRoutes);

// 5️⃣ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// 6️⃣ Socket.IO
io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("teacherMessage", (msg) => {
    io.emit("liveLectureUpdate", msg);
  });

  socket.on("studentMessage", (msg) => {
    io.emit("studentMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// 7️⃣ Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);