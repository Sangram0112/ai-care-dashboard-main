const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String },
  atsScore: { type: Number, default: 0 },
  missingKeywords: [String],
  suggestions: [String],
  formattingIssues: [String],
  status: { type: String, enum: ['draft', 'analyzed'], default: 'draft' }
}, { timestamps: true });

module.exports = mongoose.model('Resume', resumeSchema);
