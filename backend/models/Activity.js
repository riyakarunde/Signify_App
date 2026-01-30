import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  feature: String,
  action: String,
  timestamp: { type: Date, default: Date.now },
  extraData: {}
});

export default mongoose.model('Activity', activitySchema);
