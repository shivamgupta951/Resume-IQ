import { Link } from 'react-router-dom';
import { Sparkles, Zap, Target, Brain, CheckCircle, ArrowRight, Star } from 'lucide-react';

const features = [
  { icon: Zap, title: 'Instant ATS Scoring', desc: 'Get your ATS compatibility score in seconds with detailed breakdown by section.', color: 'text-warning' },
  { icon: Target, title: 'Job Description Matching', desc: 'Paste any job description and see exactly how well your resume aligns.', color: 'text-info' },
  { icon: Brain, title: 'OpenRouter AI Insights', desc: 'Powered by OpenRouter for personalized, actionable career suggestions.', color: 'text-secondary' },
  { icon: CheckCircle, title: 'Missing Skills Detection', desc: 'Identify critical skills gaps and learn what to add to beat the competition.', color: 'text-success' },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-base-100">
      {/* Navbar */}
      <nav className="navbar max-w-6xl mx-auto px-4 py-4">
        <div className="flex-1 flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg gradient-text">ResumeIQ</span>
        </div>
        <div className="flex-none gap-2">
          <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
          <Link to="/register" className="btn btn-primary btn-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-3.5 h-3.5" /> Powered by OpenRouter AI
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
          Land Your Dream Job<br />
          <span className="gradient-text">With AI-Powered Insights</span>
        </h1>
        <p className="text-xl text-base-content/60 max-w-2xl mx-auto mb-10">
          Upload your resume and get instant ATS scores, job match analysis, skill gap detection, and personalized OpenRouter AI suggestions — all in one place.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/register" className="btn btn-primary btn-lg gap-2">
            Analyze My Resume <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/login" className="btn btn-outline btn-lg">View Demo</Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-16">
          {[['10K+', 'Resumes Analyzed'], ['95%', 'Accuracy Rate'], ['3x', 'More Interviews'], ['Free', 'To Get Started']].map(([val, label]) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-extrabold gradient-text">{val}</p>
              <p className="text-sm text-base-content/50">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Everything You Need to Get Hired</h2>
        <p className="text-center text-base-content/50 mb-12">Comprehensive resume analysis powered by cutting-edge AI</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="glass-card p-6 card-hover text-center">
              <Icon className={`w-8 h-8 mx-auto mb-4 ${color}`} />
              <h3 className="font-bold mb-2">{title}</h3>
              <p className="text-sm text-base-content/60">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <div className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 rounded-3xl p-12 border border-primary/20">
          <h2 className="text-3xl font-bold mb-4">Ready to Supercharge Your Job Search?</h2>
          <p className="text-base-content/60 mb-8">Join thousands of job seekers who've improved their resumes with ResumeIQ</p>
          <Link to="/register" className="btn btn-primary btn-lg gap-2">
            Start for Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-base-300 py-8 text-center text-sm text-base-content/40">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-5 h-5 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-white" />
          </div>
          <span className="font-bold text-base-content/60">ResumeIQ</span>
        </div>
        <p>© {new Date().getFullYear()} ResumeIQ. Built with ❤️ using MERN + OpenRouter AI</p>
      </footer>
    </div>
  );
}
