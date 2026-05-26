import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../utils/api.js';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import { MessageSquare, RefreshCw, ArrowLeft, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function InterviewPrep() {
  const { id } = useParams();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [jobRole, setJobRole] = useState('');
  const [open, setOpen] = useState(null);

  const load = async (role = '') => {
    try {
      const res = await api.get(`/analysis/${id}/interview-questions`, {
        params: role ? { jobRole: role } : {},
      });
      setQuestions(res.data.questions || []);
    } catch (err) {
      toast.error(err.message || 'Failed to load questions');
    }
  };

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [id]);

  const handleRegenerate = async () => {
    setRegenerating(true);
    await load(jobRole);
    setRegenerating(false);
    toast.success('Questions regenerated!');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Link to={`/results/${id}`} className="btn btn-ghost btn-sm btn-circle">
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-primary" /> Interview Prep
          </h1>
          <p className="text-sm text-base-content/50 mt-1">AI-generated questions based on your resume</p>
        </div>
      </div>

      {/* Role filter */}
      <div className="glass-card p-4 flex flex-col sm:flex-row gap-3 items-end">
        <div className="form-control flex-1">
          <label className="label pb-1"><span className="label-text text-sm font-medium">Filter by Job Role</span></label>
          <input type="text" placeholder="e.g. Frontend Developer, Data Scientist…"
            className="input input-bordered input-sm"
            value={jobRole} onChange={e => setJobRole(e.target.value)} />
        </div>
        <button onClick={handleRegenerate} disabled={regenerating} className="btn btn-primary btn-sm gap-2">
          {regenerating ? <span className="loading loading-spinner loading-xs" /> : <RefreshCw className="w-3.5 h-3.5" />}
          Regenerate
        </button>
      </div>

      {/* Questions */}
      <div className="space-y-3">
        {questions.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Sparkles className="w-10 h-10 text-base-content/20 mx-auto mb-3" />
            <p className="text-base-content/40">No questions yet. Click Regenerate to get started.</p>
          </div>
        ) : questions.map((q, i) => (
          <div key={i} className="glass-card overflow-hidden card-hover">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center gap-3 p-4 text-left hover:bg-base-200/50 transition-colors"
            >
              <span className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">
                {i + 1}
              </span>
              <p className="flex-1 text-sm font-medium">{q}</p>
              {open === i ? <ChevronUp className="w-4 h-4 text-base-content/40 flex-shrink-0" />
                : <ChevronDown className="w-4 h-4 text-base-content/40 flex-shrink-0" />}
            </button>
            {open === i && (
              <div className="px-4 pb-4">
                <div className="bg-base-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-base-content/50 mb-2">💡 Tip to answer:</p>
                  <p className="text-sm text-base-content/70">
                    Use the STAR method — describe the <strong>Situation</strong>, your <strong>Task</strong>,
                    the <strong>Action</strong> you took, and the <strong>Result</strong> you achieved.
                    Tailor your answer to highlight skills relevant to the target role.
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
