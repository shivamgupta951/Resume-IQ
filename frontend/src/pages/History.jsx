import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api.js';
import { formatDate, formatFileSize, getScoreColor, getScoreHex, getScoreLabel } from '../utils/helpers.js';
import { FileText, Trash2, Eye, Upload, Search } from 'lucide-react';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import toast from 'react-hot-toast';

export default function History() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    api.get('/resumes')
      .then(res => setResumes(res.data.resumes))
      .catch(() => toast.error('Failed to load resumes'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id, e) => {
    e.preventDefault();
    if (!confirm('Delete this resume?')) return;
    setDeleting(id);
    try {
      await api.delete(`/resumes/${id}`);
      setResumes(r => r.filter(x => x._id !== id));
      toast.success('Deleted successfully');
    } catch { toast.error('Delete failed'); }
    finally { setDeleting(null); }
  };

  const filtered = resumes.filter(r =>
    r.originalName.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Resumes</h1>
          <p className="text-base-content/50 text-sm mt-1">{resumes.length} resume{resumes.length !== 1 ? 's' : ''} analyzed</p>
        </div>
        <Link to="/upload" className="btn btn-primary btn-sm gap-2 w-fit">
          <Upload className="w-4 h-4" /> Upload New
        </Link>
      </div>

      {resumes.length > 0 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/30" />
          <input
            type="text" placeholder="Search resumes…"
            className="input input-bordered w-full pl-9 max-w-sm"
            value={search} onChange={e => setSearch(e.target.value)}
          />
        </div>
      )}

      {resumes.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <div className="w-16 h-16 bg-base-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-base-content/30" />
          </div>
          <h3 className="text-lg font-bold mb-2">No resumes yet</h3>
          <p className="text-base-content/50 text-sm mb-6">Upload your first resume to get started</p>
          <Link to="/upload" className="btn btn-primary gap-2">
            <Upload className="w-4 h-4" /> Upload Resume
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map(resume => (
            <Link key={resume._id} to={`/results/${resume._id}`}
              className="glass-card p-5 card-hover flex items-center gap-4">
              {/* Score Badge */}
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                style={{ background: getScoreHex(resume.analysis?.atsScore || 0) }}>
                {resume.analysis?.atsScore || '?'}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{resume.originalName}</p>
                <div className="flex flex-wrap gap-3 mt-1">
                  <span className="text-xs text-base-content/50">{formatDate(resume.createdAt)}</span>
                  <span className="text-xs text-base-content/50">{formatFileSize(resume.fileSize)}</span>
                  {resume.analysis?.jobDescription && (
                    <span className="badge badge-info badge-xs">JD Matched</span>
                  )}
                  <span className={`badge badge-${getScoreColor(resume.analysis?.atsScore || 0)} badge-xs`}>
                    {getScoreLabel(resume.analysis?.atsScore || 0)}
                  </span>
                </div>
              </div>

              {/* Skills count */}
              <div className="hidden sm:flex flex-col items-center text-center flex-shrink-0">
                <span className="text-lg font-bold text-primary">{resume.analysis?.skillsFound?.length || 0}</span>
                <span className="text-xs text-base-content/40">skills</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="btn btn-ghost btn-sm btn-circle text-primary">
                  <Eye className="w-4 h-4" />
                </div>
                <button
                  onClick={(e) => handleDelete(resume._id, e)}
                  disabled={deleting === resume._id}
                  className="btn btn-ghost btn-sm btn-circle text-error"
                >
                  {deleting === resume._id
                    ? <span className="loading loading-spinner loading-xs" />
                    : <Trash2 className="w-4 h-4" />}
                </button>
              </div>
            </Link>
          ))}

          {filtered.length === 0 && (
            <p className="text-center text-base-content/40 py-8">No resumes match your search</p>
          )}
        </div>
      )}
    </div>
  );
}
