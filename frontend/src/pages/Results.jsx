import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api.js';
import ScoreRing from '../components/ui/ScoreRing.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import {
  CheckCircle, XCircle, Lightbulb, TrendingUp, AlertTriangle,
  MessageSquare, ArrowLeft, RefreshCw, Trash2, Brain
} from 'lucide-react';
import { formatDate, getScoreColor } from '../utils/helpers.js';
import toast from 'react-hot-toast';

export default function Results() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [reanalyzing, setReanalyzing] = useState(false);
  const [jobDesc, setJobDesc] = useState('');

  const load = () => {
    api.get(`/resumes/${id}`)
      .then(res => { setResume(res.data.resume); setJobDesc(res.data.resume.analysis?.jobDescription || ''); })
      .catch(() => toast.error('Resume not found'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [id]);

  const handleDelete = async () => {
    if (!confirm('Delete this resume?')) return;
    try {
      await api.delete(`/resumes/${id}`);
      toast.success('Resume deleted');
      navigate('/history');
    } catch { toast.error('Delete failed'); }
  };

  const handleReanalyze = async () => {
    setReanalyzing(true);
    try {
      const res = await api.post(`/resumes/${id}/reanalyze`, { jobDescription: jobDesc });
      setResume(res.data.resume);
      toast.success('Re-analysis complete!');
    } catch (err) { toast.error(err.message); }
    finally { setReanalyzing(false); }
  };

  if (loading) return <LoadingSpinner />;
  if (!resume) return (
    <div className="text-center py-20">
      <p className="text-xl font-bold mb-4">Resume not found</p>
      <Link to="/history" className="btn btn-primary">Back to History</Link>
    </div>
  );

  const a = resume.analysis || {};
  const radarData = [
    { subject: 'Contact', score: a.sectionScores?.contact || 0 },
    { subject: 'Summary', score: a.sectionScores?.summary || 0 },
    { subject: 'Experience', score: a.sectionScores?.experience || 0 },
    { subject: 'Education', score: a.sectionScores?.education || 0 },
    { subject: 'Skills', score: a.sectionScores?.skills || 0 },
  ];

  const tabs = ['overview', 'skills', 'suggestions', 'ai-insights', 'reanalyze'];

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link to="/history" className="btn btn-ghost btn-sm btn-circle">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold truncate max-w-sm">{resume.originalName}</h1>
            <p className="text-xs text-base-content/50">{formatDate(resume.createdAt)}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link to={`/interview/${id}`} className="btn btn-outline btn-sm gap-1.5">
            <MessageSquare className="w-3.5 h-3.5" /> Interview Prep
          </Link>
          <button onClick={handleDelete} className="btn btn-ghost btn-sm text-error btn-circle">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Score Cards */}
      <div className="glass-card p-6">
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          <ScoreRing score={a.atsScore || 0} label="ATS Score" size={130} />
          <ScoreRing score={a.jobMatchScore || 0} label="Job Match" size={130} />
          <ScoreRing score={a.formatScore || 0} label="Format" size={130} />
          <ScoreRing score={a.readabilityScore || 0} label="Readability" size={130} />
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-boxed bg-base-200 p-1 rounded-xl w-full overflow-x-auto flex">
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`tab flex-1 capitalize text-xs font-medium transition-all rounded-lg
              ${activeTab === t ? 'tab-active bg-base-100 shadow-sm' : ''}`}>
            {t.replace('-', ' ')}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'overview' && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Radar Chart */}
            <div className="glass-card p-5">
              <h3 className="font-bold mb-4">Section Breakdown</h3>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <Radar dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
                  <Tooltip formatter={v => [`${v}/100`]} />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="space-y-4">
              <div className="glass-card p-5">
                <h3 className="font-bold mb-3 flex items-center gap-2 text-success">
                  <CheckCircle className="w-4 h-4" /> Strengths
                </h3>
                <ul className="space-y-2">
                  {(a.strengths || []).map((s, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle className="w-3.5 h-3.5 text-success mt-0.5 flex-shrink-0" />{s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="glass-card p-5">
                <h3 className="font-bold mb-3 flex items-center gap-2 text-error">
                  <AlertTriangle className="w-4 h-4" /> Areas to Improve
                </h3>
                <ul className="space-y-2">
                  {(a.weaknesses || []).map((w, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <XCircle className="w-3.5 h-3.5 text-error mt-0.5 flex-shrink-0" />{w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-5">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-success">
                <CheckCircle className="w-4 h-4" /> Skills Found ({a.skillsFound?.length || 0})
              </h3>
              <div className="flex flex-wrap gap-2">
                {(a.skillsFound || []).map((s, i) => (
                  <span key={i} className="badge badge-success badge-outline">{s}</span>
                ))}
                {!a.skillsFound?.length && <p className="text-sm text-base-content/40">No skills detected</p>}
              </div>
            </div>
            <div className="glass-card p-5">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-error">
                <XCircle className="w-4 h-4" /> Missing Skills ({a.missingSkills?.length || 0})
              </h3>
              <div className="flex flex-wrap gap-2">
                {(a.missingSkills || []).map((s, i) => (
                  <span key={i} className="badge badge-error badge-outline">{s}</span>
                ))}
                {!a.missingSkills?.length && <p className="text-sm text-success/70">Great! No critical missing skills.</p>}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'suggestions' && (
          <div className="glass-card p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-warning" /> AI-Powered Suggestions
            </h3>
            <div className="space-y-3">
              {(a.suggestions || []).map((s, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-base-200 rounded-xl">
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-content text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-sm">{s}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ai-insights' && (
          <div className="glass-card p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4 text-secondary" /> OpenRouter AI Deep Insights
            </h3>
            <div className="prose prose-sm max-w-none">
              {(a.aiInsights || 'No AI insights available.').split('\n').map((p, i) => (
                p.trim() && <p key={i} className="text-sm text-base-content/80 leading-relaxed mb-3">{p}</p>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reanalyze' && (
          <div className="glass-card p-6 space-y-4">
            <h3 className="font-bold flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-info" /> Re-Analyze with Job Description
            </h3>
            <p className="text-sm text-base-content/60">Update the job description to get a fresh analysis tailored to a specific role.</p>
            <textarea
              className="textarea textarea-bordered w-full h-40 text-sm resize-none"
              placeholder="Paste the job description here…"
              value={jobDesc}
              onChange={e => setJobDesc(e.target.value)}
            />
            <button onClick={handleReanalyze} disabled={reanalyzing} className="btn btn-info gap-2">
              {reanalyzing ? <><span className="loading loading-spinner loading-sm" /> Analyzing…</> : <><RefreshCw className="w-4 h-4" /> Re-Analyze</>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
