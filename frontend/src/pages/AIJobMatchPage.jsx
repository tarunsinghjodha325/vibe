import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Zap, ChevronDown, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { JobCard, MatchScoreCircle } from '../components/common/JobCard';
import { toast } from 'sonner';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

export default function AIJobMatchPage() {
  const { user, token, credits, setCredits } = useApp();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');
  const [search, setSearch] = useState('');
  const [workType, setWorkType] = useState('');
  const [stats, setStats] = useState({ total: 0, high_match: 0, good_match: 0 });

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set('search', search);
      if (workType) params.set('work_type', workType);
      params.set('tab', tab);
      params.set('sort_by', 'best_match');
      const res = await axios.get(`${API}/api/jobs?${params}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(res.data.jobs || []);
      setStats({
        total: res.data.total || 0,
        high_match: res.data.high_match_count || 0,
        good_match: res.data.good_match_count || 0,
      });
    } catch (e) {
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  }, [token, search, workType, tab]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const handleSave = async (jobId) => {
    try {
      const res = await axios.post(`${API}/api/jobs/${jobId}/save`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.saved) {
        toast.success('Job saved!');
      } else {
        toast.success('Job removed from saved');
      }
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, is_saved: res.data.saved } : j));
    } catch (e) {
      toast.error('Failed to save job');
    }
  };

  const handleApply = async (job) => {
    try {
      const res = await axios.post(`${API}/api/jobs/${job.id}/apply`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.already_applied) {
        toast.info('Already applied to this job');
        return;
      }
      toast.success(`Applied to ${job.title} at ${job.company}! 10 credits used.`);
      setCredits(res.data.new_credits);
      setJobs(prev => prev.map(j => j.id === job.id ? { ...j, is_applied: true } : j));
      // Open company careers page
      if (job.apply_url) window.open(job.apply_url, '_blank');
    } catch (e) {
      toast.error(e?.response?.data?.detail || 'Failed to apply');
    }
  };

  const tabs = [
    { key: 'all', label: 'All Jobs', count: stats.total },
    { key: 'best', label: 'Best Matches', count: Math.min(10, stats.total) },
    { key: 'high_match', label: 'High Match', count: stats.high_match },
    { key: 'good_match', label: 'Good Match', count: stats.good_match },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header showSearch />
      <div className="max-w-[1200px] mx-auto px-6 py-6">
        <div className="flex items-start gap-6">
          {/* Main */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  AI Job Match <span className="text-orange-500">✦</span>
                </h1>
                <p className="text-xs text-gray-500 mt-0.5">Top job matches based on your resume, skills and career goals.</p>
              </div>
              <button
                onClick={fetchJobs}
                className="flex items-center gap-2 text-xs text-gray-600 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-150"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> Match Settings
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-gray-200 mb-4">
              {tabs.map(t => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  data-testid={`tab-${t.key}`}
                  className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border-b-2 transition-colors duration-150 ${
                    tab === t.key
                      ? 'border-orange-500 text-orange-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {t.label}
                  {t.count > 0 && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      tab === t.key ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {t.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-5">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input
                  type="text" value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search jobs..."
                  className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-1 focus:ring-orange-500 w-44"
                />
              </div>
              {['All', 'Remote', 'On-site', 'Hybrid'].map(wt => (
                <button
                  key={wt}
                  onClick={() => setWorkType(wt === 'All' ? '' : wt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 ${
                    (wt === 'All' && !workType) || workType === wt
                      ? 'bg-orange-500 text-white'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {wt}
                </button>
              ))}
              <button className="ml-auto flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-600 hover:bg-gray-50 bg-white transition-colors duration-150">
                Sort by: Best Match <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            {/* Job List */}
            {loading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => (
                  <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 animate-pulse">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 bg-gray-200 rounded-lg" />
                      <div className="flex-1">
                        <div className="h-4 bg-gray-200 rounded w-1/3 mb-2" />
                        <div className="h-3 bg-gray-100 rounded w-1/2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                <Search className="w-8 h-8 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No jobs found. Try different filters.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onSave={handleSave}
                    onApply={handleApply}
                  />
                ))}
              </div>
            )}

            {/* Bottom CTA */}
            <div className="mt-5 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-500" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Want even better matches?</p>
                  <p className="text-xs text-gray-600">Optimize your resume to increase your match score.</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/find-jobs')}
                className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150"
              >
                Optimize Resume with AI <span className="bg-orange-600 px-1.5 py-0.5 rounded">+120</span>
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="hidden xl:block w-72 flex-shrink-0 space-y-4">
            {/* Match Overview Donut */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Your Match Overview</h4>
              <div className="flex justify-center mb-3">
                <MatchScoreCircle score={75} size={80} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-xs text-gray-600">High Match (90%+)</span>
                  </div>
                  <span className="text-xs font-semibold">{stats.high_match}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full" />
                    <span className="text-xs text-gray-600">Good Match (70-89%)</span>
                  </div>
                  <span className="text-xs font-semibold">{stats.good_match}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-gray-400 rounded-full" />
                    <span className="text-xs text-gray-600">Fair Match (&lt;70%)</span>
                  </div>
                  <span className="text-xs font-semibold">{Math.max(0, stats.total - stats.high_match - stats.good_match)}</span>
                </div>
              </div>
            </div>

            {/* Improve Score */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Improve Your Match Score</h4>
              <div className="space-y-2">
                {[
                  { skill: 'Data Analytics', impact: '+15%', level: 'High' },
                  { skill: 'A/B Testing', impact: '+12%', level: 'High' },
                  { skill: 'Stakeholder Mgmt', impact: '+8%', level: 'Medium' },
                ].map(s => (
                  <div key={s.skill} className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-gray-800">{s.skill}</p>
                      <p className="text-[10px] text-gray-500">{s.level} Impact</p>
                    </div>
                    <span className="text-xs font-bold text-green-600">{s.impact}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => navigate('/career-path')} className="w-full mt-3 text-xs text-orange-500 font-medium py-2 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors duration-150">
                View All Skill Gaps →
              </button>
            </div>

            {/* Job Alert */}
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Job Alert</h4>
              <p className="text-xs text-gray-600 mb-3">Senior Product Manager · Bangalore</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Weekly Email</span>
                <button
                  className="w-9 h-5 bg-green-500 rounded-full relative transition-colors duration-150"
                  onClick={() => toast.success('Job alert settings updated')}
                >
                  <span className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow" />
                </button>
              </div>
              <button onClick={() => navigate('/job-alerts')} className="w-full mt-3 text-xs text-orange-500 font-medium py-2 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors duration-150">
                Manage Alerts →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
