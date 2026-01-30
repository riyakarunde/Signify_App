import mongoose from "mongoose";

const studentHistorySchema = new mongoose.Schema({
  studentId: String,
  studentName: String,
  detectedText: String,
  signs: [String],
  moduleUsed: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("StudentHistory", studentHistorySchema);
