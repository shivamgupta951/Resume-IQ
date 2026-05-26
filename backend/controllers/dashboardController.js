import Resume from '../models/Resume.js';

export const getDashboardStats = async (req, res) => {
  const userId = req.user.id;

  const resumes = await Resume.find({ user: userId, status: 'completed' })
    .select('analysis originalName createdAt')
    .sort({ createdAt: -1 });

  const totalResumes = resumes.length;
  const avgAtsScore = totalResumes
    ? Math.round(resumes.reduce((sum, r) => sum + (r.analysis?.atsScore || 0), 0) / totalResumes)
    : 0;
  const highestScore = totalResumes
    ? Math.max(...resumes.map(r => r.analysis?.atsScore || 0))
    : 0;

  // Score distribution
  const scoreDistribution = {
    excellent: resumes.filter(r => (r.analysis?.atsScore || 0) >= 80).length,
    good: resumes.filter(r => (r.analysis?.atsScore || 0) >= 60 && (r.analysis?.atsScore || 0) < 80).length,
    average: resumes.filter(r => (r.analysis?.atsScore || 0) >= 40 && (r.analysis?.atsScore || 0) < 60).length,
    poor: resumes.filter(r => (r.analysis?.atsScore || 0) < 40).length,
  };

  // Skill frequency across all resumes
  const skillMap = {};
  resumes.forEach(r => {
    (r.analysis?.skillsFound || []).forEach(skill => {
      skillMap[skill] = (skillMap[skill] || 0) + 1;
    });
  });
  const topSkills = Object.entries(skillMap)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([skill, count]) => ({ skill, count }));

  // Recent activity (last 5 resumes)
  const recentActivity = resumes.slice(0, 5).map(r => ({
    id: r._id,
    name: r.originalName,
    atsScore: r.analysis?.atsScore || 0,
    date: r.createdAt,
  }));

  // Score trend over time
  const scoreTrend = resumes
    .slice(0, 10)
    .reverse()
    .map(r => ({
      date: r.createdAt,
      score: r.analysis?.atsScore || 0,
      name: r.originalName,
    }));

  res.json({
    success: true,
    stats: {
      totalResumes,
      avgAtsScore,
      highestScore,
      scoreDistribution,
      topSkills,
      recentActivity,
      scoreTrend,
    },
  });
};
