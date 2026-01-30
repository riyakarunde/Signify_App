import mongoose from 'mongoose';

const liveLectureSchema = new mongoose.Schema({
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  text: String,
  language: String,
  isLive: Boolean,
  studentsMessages: [
    { student: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, text: String, time: Date }
  ],
  startedAt: Date
});

export default mongoose.model('LiveLecture', liveLectureSchema);
