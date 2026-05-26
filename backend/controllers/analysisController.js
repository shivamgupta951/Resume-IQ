import Resume from '../models/Resume.js';
import { generateInterviewQuestions, optimizeForJob } from '../utils/gemini.js';

export const getInterviewQuestions = async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  const { jobRole } = req.query;
  const result = await generateInterviewQuestions(resume.rawText, jobRole);

  if (!result.success) {
    return res.status(500).json({ success: false, message: result.error });
  }

  res.json({ success: true, questions: result.questions });
};

export const optimizeResume = async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  const { jobDescription } = req.body;
  if (!jobDescription) {
    return res.status(400).json({ success: false, message: 'Job description is required for optimization' });
  }

  const result = await optimizeForJob(resume.rawText, jobDescription);
  if (!result.success) {
    return res.status(500).json({ success: false, message: result.error });
  }

  res.json({ success: true, optimization: result.data });
};

export const compareResumes = async (req, res) => {
  const { resumeIds } = req.body;
  if (!resumeIds || resumeIds.length < 2) {
    return res.status(400).json({ success: false, message: 'At least 2 resume IDs required' });
  }

  const resumes = await Resume.find({
    _id: { $in: resumeIds },
    user: req.user.id,
    status: 'completed',
  }).select('-rawText');

  if (resumes.length < 2) {
    return res.status(404).json({ success: false, message: 'Could not find the specified resumes' });
  }

  const comparison = resumes.map(r => ({
    id: r._id,
    name: r.originalName,
    atsScore: r.analysis?.atsScore || 0,
    jobMatchScore: r.analysis?.jobMatchScore || 0,
    skillsCount: r.analysis?.skillsFound?.length || 0,
    missingSkillsCount: r.analysis?.missingSkills?.length || 0,
    uploadDate: r.createdAt,
  }));

  res.json({ success: true, comparison });
};
