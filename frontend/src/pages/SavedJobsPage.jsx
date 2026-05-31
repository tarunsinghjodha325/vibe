import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bookmark, ChevronDown, Filter, CheckCircle, Zap, MessageSquare, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { JobCard } from '../components/common/JobCard';
import { toast } from 'sonner';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

export default function SavedJobsPage() {
  const { user, token, credits, setCredits } = useApp();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [counts, setCounts] = useState({ all: 0, interested: 0, shortlisted: 0, applied: 0 });
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) fetchSavedJobs();
  }, [token, activeTab]);

  const fetchSavedJobs = async () => {
    setLoading(true);
    try {
      const params = activeTab !== 'all' ? `?status=${activeTab}` : '';
      const res = await axios.get(`${API}/api/jobs/saved${params}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(res.data.jobs || []);
      setCounts(res.data.counts || {});
    } catch (e) {
      toast.error('Failed to load saved jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (jobId) => {
    try {
      await axios.post(`${API}/api/jobs/${jobId}/save`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Job removed from saved');
      setJobs(prev => prev.filter(j => j.id !== jobId));
      setCounts(prev => ({ ...prev, all: Math.max(0, (prev.all || 1) - 1) }));
    } catch (e) { toast.error('Failed to remove'); }
  };

  const handleApply = async (job) => {
    try {
      const res = await axios.post(`${API}/api/jobs/${job.id}/apply`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.already_applied) { toast.info('Already applied'); return; }
      toast.success(`Applied to ${job.title}! 10 credits used.`);
      setCredits(res.data.new_credits);
      setJobs(prev => prev.map(j => j.id === job.id ? { ...j, is_applied: true, save_status: 'applied' } : j));
      fetchSavedJobs();
      if (job.apply_url) window.open(job.apply_url, '_blank');
    } catch (e) { toast.error(e?.response?.data?.detail || 'Failed to apply'); }
  };

  const tabs = [
    { key: 'all', label: 'All', count: counts.all || 0 },
    { key: 'interested', label: 'Interested', count: counts.interested || 0 },
    { key: 'shortlisted', label: 'Shortlisted', count: counts.shortlisted || 0 },
    { key: 'applied', label: 'Applied', count: counts.applied || 0 },
  ];

  const applied = counts.applied || 0;
  const highMatch = jobs.filter(j => j.match_score >= 75).length;

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="Saved Jobs" subtitle="Jobs you saved for later. Track, compare and apply when you're ready." />
      <div className="max-w-[1200px] mx-auto px-6 py-6">
        <div className="flex items-start gap-6">
          {/* Main */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-orange-500" />
                Saved Jobs ({counts.all || 0})
              </h1>
              <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors duration-150 bg-white">
                Sort by: Recently Saved <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4">
              {tabs.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  data-testid={`saved-tab-${tab.key}`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 ${
                    activeTab === tab.key
                      ? 'bg-orange-500 text-white'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {tab.label}
                  {tab.count > 0 && <span className={`text-[9px] px-1 py-0.5 rounded-full ${
                    activeTab === tab.key ? 'bg-orange-600' : 'bg-gray-100 text-gray-500'
                  }`}>{tab.count}</span>}
                </button>
              ))}
            </div>

            {/* Jobs List */}
            {loading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => (
                  <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 h-32 animate-pulse" />
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                <Bookmark className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">No saved jobs yet</p>
                <p className="text-xs text-gray-400 mb-4">Browse jobs and save the ones you like!</p>
                <button
                  onClick={() => navigate('/jobs')}
                  className="bg-orange-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-orange-600 transition-colors duration-150"
                >
                  Browse Jobs
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {jobs.map(job => (
                  <JobCard
                    key={job.id}
                    job={{ ...job, is_saved: true }}
                    onSave={handleUnsave}
                    onApply={handleApply}
                    showCheckbox
                  />
                ))}
              </div>
            )}

            {/* Bottom CTA */}
            <div className="mt-5 bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-4 flex items-center gap-3">
              <span className="text-2xl">🤖</span>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">Want more high-match jobs?</p>
                <p className="text-xs text-gray-600">AI can optimize your resume and increase your match score.</p>
              </div>
              <button
                onClick={() => navigate('/find-jobs')}
                className="flex items-center gap-1.5 bg-orange-500 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150 flex-shrink-0"
              >
                ✦ Optimize My Resume
              </button>
            </div>
          </div>

          {/* Right Panel */}
          <div className="hidden xl:block w-64 flex-shrink-0 space-y-4">
            {/* AI Insights */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                AI Insights for Your Saved Jobs <span className="text-orange-500">✦</span>
              </h4>
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center bg-gray-50 rounded-xl p-2">
                  <p className="text-lg font-bold text-gray-900">{counts.all || 0}</p>
                  <p className="text-[10px] text-gray-500">Saved</p>
                </div>
                <div className="text-center bg-green-50 rounded-xl p-2">
                  <p className="text-lg font-bold text-green-700">{highMatch}</p>
                  <p className="text-[10px] text-gray-500">High Match</p>
                </div>
                <div className="text-center bg-blue-50 rounded-xl p-2">
                  <p className="text-lg font-bold text-blue-700">{applied}</p>
                  <p className="text-[10px] text-gray-500">Applied</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-1">Keep going! Apply to more high-match jobs.</p>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: `${Math.min(100, (applied / 10) * 100)}%` }} />
              </div>
              <p className="text-[10px] text-gray-400 mt-1">{applied}/10 applied</p>
            </div>

            {/* Career Guidance */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Get Personalized Career Guidance</h4>
              <p className="text-xs text-gray-500 mb-3">Talk to AI Career Coach or connect with industry experts for 1:1 guidance.</p>
              <button
                onClick={() => navigate('/ai-coach')}
                className="w-full py-2 bg-orange-500 text-white rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150 mb-2"
              >
                Talk to AI Career Coach
              </button>
              <button
                onClick={() => toast.info('Industry experts coming soon!')}
                className="w-full py-2 border border-gray-200 text-gray-600 rounded-xl text-xs font-medium hover:bg-gray-50 transition-colors duration-150"
              >
                Talk to Industry Expert
              </button>
            </div>

            {/* Boost Match */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Boost Your Match & Applications</h4>
              <div className="space-y-2">
                {[
                  { label: 'AI Resume Optimization', credits: 120, color: 'text-orange-600 bg-orange-50' },
                  { label: 'Tailor Resume for Job', credits: 60, color: 'text-blue-600 bg-blue-50' },
                  { label: 'Generate Cover Letter', credits: 60, color: 'text-purple-600 bg-purple-50' },
                  { label: 'Deep ATS Analysis', credits: 75, color: 'text-green-600 bg-green-50' },
                ].map(item => (
                  <button
                    key={item.label}
                    onClick={() => navigate('/find-jobs')}
                    className={`flex items-center justify-between w-full text-left p-2 rounded-lg ${item.color} hover:opacity-90 transition-opacity duration-150`}
                  >
                    <span className="text-[11px] font-medium">{item.label}</span>
                    <div className="flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      <span className="text-[11px] font-semibold">{item.credits}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
