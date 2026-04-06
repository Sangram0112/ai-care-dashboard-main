const Resume = require('../models/Resume');

exports.getResumes = async (req, res, next) => {
  try {
    const filter = req.user.role === 'user' ? { user: req.user._id } : {};
    res.json(await Resume.find(filter).populate('user', 'name email'));
  } catch (e) { next(e); }
};
exports.createResume = async (req, res, next) => {
  try {
    req.body.user = req.user._id;
    res.status(201).json(await Resume.create(req.body));
  } catch (e) { next(e); }
};
exports.updateResume = async (req, res, next) => {
  try {
    const resume = await Resume.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!resume) return res.status(404).json({ message: 'Not found' });
    res.json(resume);
  } catch (e) { next(e); }
};
exports.deleteResume = async (req, res, next) => {
  try {
    await Resume.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};
