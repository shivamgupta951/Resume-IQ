import { Link } from 'react-router-dom';
import { Download, Eye, Star, Upload } from 'lucide-react';

const templates = [
  {
    id: 1, name: 'Modern Professional', category: 'Tech', rating: 4.9,
    desc: 'Clean two-column layout with skills sidebar. Perfect for software engineers and tech roles.',
    tags: ['ATS Friendly', 'Tech', 'Modern'], color: 'from-primary to-secondary', popular: true,
    sections: ['Contact', 'Summary', 'Experience', 'Skills', 'Education', 'Projects'],
  },
  {
    id: 2, name: 'Executive Classic', category: 'Management', rating: 4.8,
    desc: 'Elegant single-column design for senior professionals and leadership roles.',
    tags: ['Management', 'Traditional', 'Senior'], color: 'from-neutral to-neutral/60', popular: false,
    sections: ['Contact', 'Profile', 'Experience', 'Education', 'Achievements'],
  },
  {
    id: 3, name: 'Creative Minimal', category: 'Design', rating: 4.7,
    desc: 'Bold header with minimal design for creative professionals and designers.',
    tags: ['Creative', 'Design', 'Minimal'], color: 'from-secondary to-accent', popular: false,
    sections: ['Contact', 'About', 'Portfolio', 'Skills', 'Experience'],
  },
  {
    id: 4, name: 'Data Science Pro', category: 'Data', rating: 4.9,
    desc: 'Structured layout highlighting technical skills, projects and quantified achievements.',
    tags: ['Data Science', 'Analytics', 'Tech'], color: 'from-info to-success', popular: true,
    sections: ['Contact', 'Summary', 'Skills', 'Experience', 'Projects', 'Education', 'Publications'],
  },
  {
    id: 5, name: 'Fresh Graduate', category: 'Entry Level', rating: 4.6,
    desc: 'Education-first layout ideal for new graduates entering the job market.',
    tags: ['Entry Level', 'Graduate', 'Simple'], color: 'from-success to-info', popular: false,
    sections: ['Contact', 'Objective', 'Education', 'Internships', 'Skills', 'Activities'],
  },
  {
    id: 6, name: 'Finance Expert', category: 'Finance', rating: 4.8,
    desc: 'Professional layout tailored for finance, banking and accounting roles.',
    tags: ['Finance', 'Banking', 'Professional'], color: 'from-warning to-error', popular: false,
    sections: ['Contact', 'Summary', 'Experience', 'Certifications', 'Education', 'Skills'],
  },
];

export default function Templates() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold">Resume Templates</h1>
        <p className="text-base-content/50 text-sm mt-1">ATS-optimized templates to get you noticed</p>
      </div>

      {/* Info Banner */}
      <div className="glass-card p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 border-l-4 border-primary">
        <div className="flex-1">
          <p className="font-semibold text-sm">📋 How to use these templates</p>
          <p className="text-xs text-base-content/60 mt-1">
            Download a template, fill in your details, export as PDF, then upload here for instant ATS analysis.
          </p>
        </div>
        <Link to="/upload" className="btn btn-primary btn-sm gap-2 flex-shrink-0">
          <Upload className="w-3.5 h-3.5" /> Analyze My Resume
        </Link>
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {templates.map(tpl => (
          <div key={tpl.id} className="glass-card overflow-hidden card-hover group">
            {/* Preview Area */}
            <div className={`h-36 bg-gradient-to-br ${tpl.color} relative p-4 flex flex-col justify-end`}>
              {tpl.popular && (
                <div className="absolute top-3 right-3 badge badge-warning gap-1 text-xs">
                  <Star className="w-3 h-3" /> Popular
                </div>
              )}
              <div className="absolute top-3 left-3 badge badge-neutral/30 text-white text-xs border-0">
                {tpl.category}
              </div>
              {/* Mini resume preview */}
              <div className="bg-white/90 rounded-lg p-2 space-y-1.5">
                <div className="h-2 bg-gray-300 rounded w-3/4" />
                <div className="h-1.5 bg-gray-200 rounded w-1/2" />
                <div className="flex gap-1 mt-1">
                  {[40, 30, 25].map((w, i) => (
                    <div key={i} className="h-1 bg-gray-200 rounded" style={{ width: `${w}%` }} />
                  ))}
                </div>
                <div className="h-1 bg-gray-200 rounded w-full" />
                <div className="h-1 bg-gray-200 rounded w-5/6" />
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-bold">{tpl.name}</h3>
                <div className="flex items-center gap-1 text-warning flex-shrink-0">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="text-xs font-semibold">{tpl.rating}</span>
                </div>
              </div>
              <p className="text-xs text-base-content/60 mb-3">{tpl.desc}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {tpl.tags.map(tag => (
                  <span key={tag} className="badge badge-ghost badge-xs">{tag}</span>
                ))}
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-base-content/50 mb-1.5">Sections included:</p>
                <p className="text-xs text-base-content/60">{tpl.sections.join(' · ')}</p>
              </div>

              <div className="flex gap-2">
                <button className="btn btn-primary btn-sm flex-1 gap-1.5">
                  <Download className="w-3.5 h-3.5" /> Download
                </button>
                <button className="btn btn-outline btn-sm btn-circle">
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Coming Soon */}
      <div className="glass-card p-6 text-center border-dashed border-2 border-base-300">
        <p className="font-bold mb-1">🚀 More templates coming soon</p>
        <p className="text-sm text-base-content/50">
          LinkedIn-optimized, DOCX builder, multi-language support, and downloadable PDF reports are in the roadmap!
        </p>
      </div>
    </div>
  );
}
