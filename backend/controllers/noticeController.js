import Notice from '../models/Notice.js';

export const getNotices = async (req, res) => {
  const notices = await Notice.find().populate('createdBy', 'name role');
  res.json(notices);
};

export const createNotice = async (req, res) => {
  const { title, message } = req.body;
  const notice = await Notice.create({ title, message, createdBy: req.user._id });
  res.json(notice);
};

export const updateNotice = async (req, res) => {
  const { title, message } = req.body;
  const notice = await Notice.findByIdAndUpdate(req.params.id, { title, message, updatedAt: new Date() }, { new: true });
  res.json(notice);
};

export const deleteNotice = async (req, res) => {
  await Notice.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};
