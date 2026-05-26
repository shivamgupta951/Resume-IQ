import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
  atsScore: { type: Number, default: 0 },
  jobMatchScore: { type: Number, default: 0 },
  skillsFound: [String],
  missingSkills: [String],
  strengths: [String],
  weaknesses: [String],
  suggestions: [String],
  keywordDensity: { type: Number, default: 0 },
  formatScore: { type: Number, default: 0 },
  readabilityScore: { type: Number, default: 0 },
  sectionScores: {
    contact: { type: Number, default: 0 },
    summary: { type: Number, default: 0 },
    experience: { type: Number, default: 0 },
    education: { type: Number, default: 0 },
    skills: { type: Number, default: 0 },
  },
  jobDescription: { type: String, default: '' },
  aiInsights: { type: String, default: '' },
  interviewQuestions: [String],
}, { _id: false });

const resumeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  fileName: { type: String, required: true },
  originalName: { type: String, required: true },
  fileSize: { type: Number, required: true },
  mimeType: { type: String, required: true },
  rawText: { type: String, default: '' },
  parsedData: {
    name: String,
    email: String,
    phone: String,
    location: String,
    summary: String,
    experience: [mongoose.Schema.Types.Mixed],
    education: [mongoose.Schema.Types.Mixed],
    skills: [String],
    certifications: [String],
    languages: [String],
    projects: [mongoose.Schema.Types.Mixed],
  },
  analysis: analysisSchema,
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending',
  },
  templateUsed: { type: String, default: null },
}, { timestamps: true });

export default mongoose.model('Resume', resumeSchema);
