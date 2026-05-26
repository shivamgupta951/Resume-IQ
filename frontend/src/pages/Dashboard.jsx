import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../utils/api.js';
import StatCard from '../components/ui/StatCard.jsx';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FileText, TrendingUp, Award, Upload, ArrowRight, Clock } from 'lucide-react';
import { formatDate, getScoreColor, getScoreHex, truncate } from '../utils/helpers.js';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(res => setStats(res.data.stats))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const pieData = stats ? [
    { name: 'Excellent', value: stats.scoreDistribution.excellent, color: '#22c55e' },
    { name: 'Good', value: stats.scoreDistribution.good, color: '#0ea5e9' },
    { name: 'Average', value: stats.scoreDistribution.average, color: '#f59e0b' },
    { name: 'Poor', value: stats.scoreDistribution.poor, color: '#ef4444' },
  ].filter(d => d.value > 0) : [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p className="text-base-content/50 text-sm mt-1">Here's your resume performance overview</p>
        </div>
        <Link to="/upload" className="btn btn-primary gap-2 w-fit">
          <Upload className="w-4 h-4" /> Analyze New Resume
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Resumes Analyzed" value={stats?.totalResumes || 0} color="primary" sub="total uploads" />
        <StatCard icon={TrendingUp} label="Average ATS Score" value={`${stats?.avgAtsScore || 0}%`} color="info" sub="across all resumes" />
        <StatCard icon={Award} label="Best ATS Score" value={`${stats?.highestScore || 0}%`} color="success" sub="highest achieved" />
        <StatCard icon={Clock} label="Skills Tracked" value={stats?.topSkills?.length || 0} color="secondary" sub="unique skills found" />
      </div>

      {/* Empty state */}
      {!stats?.totalResumes && (
        <div className="glass-card p-12 text-center">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Upload className="w-8 h-8 text-primary" />
          </div>
          <h3 className="text-lg font-bold mb-2">No resumes yet</h3>
          <p className="text-base-content/50 text-sm mb-6">Upload your first resume to get AI-powered insights and ATS scoring.</p>
          <Link to="/upload" className="btn btn-primary gap-2">
            <Upload className="w-4 h-4" /> Upload Your First Resume
          </Link>
        </div>
      )}

      {stats?.totalResumes > 0 && (
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Score Trend */}
          <div className="lg:col-span-2 glass-card p-5">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" /> ATS Score Trend
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={stats.scoreTrend}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} tickFormatter={v => truncate(v, 12)} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => [`${v}`, 'ATS Score']} labelFormatter={l => truncate(l, 20)} />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Score Distribution */}
          <div className="glass-card p-5">
            <h3 className="font-bold mb-4">Score Distribution</h3>
            {pieData.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={70}>
                      {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(v, name) => [v, name]} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1.5 mt-2">
                  {pieData.map(d => (
                    <div key={d.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                        <span>{d.name}</span>
                      </div>
                      <span className="font-semibold">{d.value}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-sm text-base-content/40 text-center py-8">No data yet</p>
            )}
          </div>
        </div>
      )}

      {/* Top Skills + Recent */}
      {stats?.totalResumes > 0 && (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top Skills */}
          <div className="glass-card p-5">
            <h3 className="font-bold mb-4">Top Skills in Your Resumes</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.topSkills?.slice(0, 8)} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="skill" tick={{ fontSize: 11 }} width={80} />
                <Tooltip />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity */}
          <div className="glass-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">Recent Activity</h3>
              <Link to="/history" className="text-primary text-xs font-medium flex items-center gap-1 hover:underline">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {stats.recentActivity?.map(item => (
                <Link key={item.id} to={`/results/${item.id}`}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-base-200 transition-colors group">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}
                    style={{ background: getScoreHex(item.atsScore) }}>
                    {item.atsScore}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-base-content/40">{formatDate(item.date)}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-base-content/30 group-hover:text-primary transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
