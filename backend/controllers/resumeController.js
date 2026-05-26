import Resume from '../models/Resume.js';
import User from '../models/User.js';
import { extractTextFromPDF, sanitizeText } from '../utils/pdfParser.js';
import { analyzeResumeWithGemini, generateInterviewQuestions, optimizeForJob } from '../utils/gemini.js';

export const uploadResume = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const { jobDescription } = req.body;

  // Extract text from PDF
  const parseResult = await extractTextFromPDF(req.file.buffer);
  if (!parseResult.success) {
    return res.status(400).json({ success: false, message: 'Could not parse PDF: ' + parseResult.error });
  }

  const cleanText = sanitizeText(parseResult.text);
  if (cleanText.length < 100) {
    return res.status(400).json({ success: false, message: 'PDF appears to be empty or unreadable. Please upload a text-based PDF.' });
  }

  // Create resume document
  const resume = await Resume.create({
    user: req.user.id,
    fileName: `${Date.now()}-${req.file.originalname}`,
    originalName: req.file.originalname,
    fileSize: req.file.size,
    mimeType: req.file.mimetype,
    rawText: cleanText,
    status: 'processing',
  });

  // Run OpenRouter AI analysis
  const aiResult = await analyzeResumeWithGemini(cleanText, jobDescription);

  if (!aiResult.success) {
    resume.status = 'failed';
    await resume.save();
    return res.status(500).json({ success: false, message: 'AI analysis failed: ' + aiResult.error });
  }

  const d = aiResult.data;

  // Update resume with analysis
  resume.status = 'completed';
  resume.parsedData = {
    name: d.parsedData?.name || '',
    email: d.parsedData?.email || '',
    phone: d.parsedData?.phone || '',
    location: d.parsedData?.location || '',
    summary: d.parsedData?.summary || '',
    skills: d.parsedData?.skills || [],
    certifications: d.parsedData?.certifications || [],
    languages: d.parsedData?.languages || [],
    experience: [],
    education: [],
    projects: [],
  };
  resume.analysis = {
    atsScore: d.atsScore || 0,
    jobMatchScore: d.jobMatchScore || d.atsScore || 0,
    formatScore: d.formatScore || 0,
    readabilityScore: d.readabilityScore || 0,
    keywordDensity: d.keywordDensity || 0,
    sectionScores: d.sectionScores || {},
    skillsFound: d.skillsFound || [],
    missingSkills: d.missingSkills || [],
    strengths: d.strengths || [],
    weaknesses: d.weaknesses || [],
    suggestions: d.suggestions || [],
    aiInsights: d.aiInsights || '',
    interviewQuestions: d.interviewQuestions || [],
    jobDescription: jobDescription || '',
  };

  await resume.save();

  // Update user stats
  const userResumes = await Resume.find({ user: req.user.id, status: 'completed' });
  const avgScore = userResumes.reduce((sum, r) => sum + (r.analysis?.atsScore || 0), 0) / userResumes.length;
  await User.findByIdAndUpdate(req.user.id, {
    totalResumes: userResumes.length,
    avgAtsScore: Math.round(avgScore),
  });

  res.status(201).json({ success: true, resume });
};

export const getResumes = async (req, res) => {
  const resumes = await Resume.find({ user: req.user.id })
    .select('-rawText')
    .sort({ createdAt: -1 });
  res.json({ success: true, count: resumes.length, resumes });
};

export const getResume = async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }
  res.json({ success: true, resume });
};

export const deleteResume = async (req, res) => {
  const resume = await Resume.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  // Update user stats
  const remaining = await Resume.find({ user: req.user.id, status: 'completed' });
  const avgScore = remaining.length
    ? remaining.reduce((sum, r) => sum + (r.analysis?.atsScore || 0), 0) / remaining.length
    : 0;
  await User.findByIdAndUpdate(req.user.id, {
    totalResumes: remaining.length,
    avgAtsScore: Math.round(avgScore),
  });

  res.json({ success: true, message: 'Resume deleted successfully' });
};

export const reanalyze = async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.user.id });
  if (!resume) {
    return res.status(404).json({ success: false, message: 'Resume not found' });
  }

  const { jobDescription } = req.body;
  resume.status = 'processing';
  await resume.save();

  const aiResult = await analyzeResumeWithGemini(resume.rawText, jobDescription);
  if (!aiResult.success) {
    resume.status = 'failed';
    await resume.save();
    return res.status(500).json({ success: false, message: 'Re-analysis failed' });
  }

  const d = aiResult.data;
  resume.analysis = {
    atsScore: d.atsScore || 0,
    jobMatchScore: d.jobMatchScore || d.atsScore || 0,
    formatScore: d.formatScore || 0,
    readabilityScore: d.readabilityScore || 0,
    keywordDensity: d.keywordDensity || 0,
    sectionScores: d.sectionScores || {},
    skillsFound: d.skillsFound || [],
    missingSkills: d.missingSkills || [],
    strengths: d.strengths || [],
    weaknesses: d.weaknesses || [],
    suggestions: d.suggestions || [],
    aiInsights: d.aiInsights || '',
    interviewQuestions: d.interviewQuestions || [],
    jobDescription: jobDescription || resume.analysis.jobDescription,
  };
  resume.status = 'completed';
  await resume.save();

  res.json({ success: true, resume });
};
