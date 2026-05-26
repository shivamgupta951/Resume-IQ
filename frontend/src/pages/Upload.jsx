import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import api from '../utils/api.js';
import toast from 'react-hot-toast';
import { Upload as UploadIcon, FileText, X, Sparkles, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { formatFileSize } from '../utils/helpers.js';

const steps = [
  { label: 'Uploading PDF', desc: 'Sending your resume securely…' },
  { label: 'Extracting Content', desc: 'Reading and parsing resume text…' },
  { label: 'AI Analysis', desc: 'OpenRouter AI is analyzing your resume…' },
  { label: 'Scoring', desc: 'Calculating ATS score and metrics…' },
  { label: 'Done!', desc: 'Redirecting to your results…' },
];

export default function Upload() {
  const [file, setFile] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const [showJD, setShowJD] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const onDrop = useCallback((accepted, rejected) => {
    if (rejected.length > 0) return toast.error('Only PDF files up to 5MB are accepted');
    if (accepted.length > 0) setFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop, accept: { 'application/pdf': ['.pdf'] }, maxFiles: 1, maxSize: 5 * 1024 * 1024,
  });

  const handleSubmit = async () => {
    if (!file) return toast.error('Please select a PDF resume first');
    setLoading(true);
    setStep(0);

    // Simulate step progression
    const stepTimer = setInterval(() => {
      setStep(s => { if (s < 3) return s + 1; clearInterval(stepTimer); return s; });
    }, 2000);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      if (jobDesc.trim()) formData.append('jobDescription', jobDesc.trim());

      const res = await api.post('/resumes', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      clearInterval(stepTimer);
      setStep(4);
      toast.success('Analysis complete! 🎉');
      setTimeout(() => navigate(`/results/${res.data.resume._id}`), 800);
    } catch (err) {
      clearInterval(stepTimer);
      toast.error(err.message || 'Upload failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Analyze Your Resume</h1>
        <p className="text-base-content/50 text-sm mt-1">Upload a PDF and get instant AI-powered insights</p>
      </div>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200
          ${isDragActive ? 'border-primary bg-primary/5 scale-[1.01]' : 'border-base-300 hover:border-primary/50 hover:bg-base-200/50'}
          ${file ? 'border-success bg-success/5' : ''}
          ${loading ? 'pointer-events-none opacity-60' : ''}`}
      >
        <input {...getInputProps()} />
        {file ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-14 h-14 bg-success/10 rounded-2xl flex items-center justify-center">
              <FileText className="w-7 h-7 text-success" />
            </div>
            <div>
              <p className="font-semibold text-success">{file.name}</p>
              <p className="text-sm text-base-content/50">{formatFileSize(file.size)}</p>
            </div>
            <button type="button" onClick={e => { e.stopPropagation(); setFile(null); }}
              className="btn btn-ghost btn-xs gap-1 text-error mt-1">
              <X className="w-3 h-3" /> Remove
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${isDragActive ? 'bg-primary/10' : 'bg-base-200'}`}>
              <UploadIcon className={`w-7 h-7 ${isDragActive ? 'text-primary' : 'text-base-content/40'}`} />
            </div>
            <div>
              <p className="font-semibold">{isDragActive ? 'Drop it here!' : 'Drag & drop your resume'}</p>
              <p className="text-sm text-base-content/50 mt-1">or <span className="text-primary font-medium">click to browse</span></p>
              <p className="text-xs text-base-content/30 mt-2">PDF only · Max 5MB</p>
            </div>
          </div>
        )}
      </div>

      {/* Job Description Toggle */}
      <div className="glass-card overflow-hidden">
        <button
          onClick={() => setShowJD(v => !v)}
          className="w-full flex items-center justify-between p-4 hover:bg-base-200/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-info/10 rounded-lg flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-info" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">Job Description (Optional)</p>
              <p className="text-xs text-base-content/50">Add for better job-match scoring</p>
            </div>
          </div>
          {showJD ? <ChevronUp className="w-4 h-4 text-base-content/40" /> : <ChevronDown className="w-4 h-4 text-base-content/40" />}
        </button>
        {showJD && (
          <div className="px-4 pb-4">
            <textarea
              className="textarea textarea-bordered w-full h-36 text-sm resize-none"
              placeholder="Paste the job description here to get personalized skill gap analysis and job match score…"
              value={jobDesc}
              onChange={e => setJobDesc(e.target.value)}
              disabled={loading}
            />
          </div>
        )}
      </div>

      {/* Loading Progress */}
      {loading && (
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <h3 className="font-semibold">Analyzing with OpenRouter AI…</h3>
          </div>
          <div className="space-y-3">
            {steps.map((s, i) => (
              <div key={i} className={`flex items-center gap-3 transition-opacity duration-300 ${i > step ? 'opacity-30' : 'opacity-100'}`}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold
                  ${i < step ? 'bg-success text-white' : i === step ? 'bg-primary text-white' : 'bg-base-200 text-base-content/40'}`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <div>
                  <p className={`text-sm font-medium ${i === step ? 'text-primary' : ''}`}>{s.label}</p>
                  {i === step && <p className="text-xs text-base-content/50">{s.desc}</p>}
                </div>
                {i === step && <span className="loading loading-dots loading-xs text-primary ml-auto" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Submit */}
      {!loading && (
        <button onClick={handleSubmit} disabled={!file} className="btn btn-primary w-full gap-2 btn-lg">
          <Sparkles className="w-5 h-5" />
          Analyze with OpenRouter AI
        </button>
      )}
    </div>
  );
}
