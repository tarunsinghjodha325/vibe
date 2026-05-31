import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, RefreshCw, Search, ChevronDown, Gift } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { JobCard } from '../components/common/JobCard';
import { toast } from 'sonner';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const API = process.env.REACT_APP_BACKEND_URL;

export default function FindJobsPage() {
  const { user, token, credits, refreshCredits, spendCredits, setCredits } = useApp();
  const navigate = useNavigate();
  const [creditsData, setCreditsData] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      fetchCredits();
      fetchJobs();
    }
  }, [token]);

  const fetchCredits = async () => {
    try {
      const res = await axios.get(`${API}/api/credits`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCreditsData(res.data);
    } catch (e) {}
  };

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API}/api/jobs?sort_by=best_match`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(res.data.jobs || []);
    } catch (e) {} finally {
      setLoading(false);
    }
  };

  const handleSave = async (jobId) => {
    try {
      const res = await axios.post(`${API}/api/jobs/${jobId}/save`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(prev => prev.map(j => j.id === jobId ? { ...j, is_saved: res.data.saved } : j));
      toast.success(res.data.saved ? 'Job saved!' : 'Job removed from saved');
    } catch (e) { toast.error('Failed to save job'); }
  };

  const handleApply = async (job) => {
    try {
      const res = await axios.post(`${API}/api/jobs/${job.id}/apply`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.already_applied) { toast.info('Already applied'); return; }
      toast.success(`Applied to ${job.title}! 10 credits used.`);
      setCredits(res.data.new_credits);
      setJobs(prev => prev.map(j => j.id === job.id ? { ...j, is_applied: true } : j));
      fetchCredits();
      if (job.apply_url) window.open(job.apply_url, '_blank');
    } catch (e) { toast.error(e?.response?.data?.detail || 'Failed to apply'); }
  };

  const handleReferral = async () => {
    try {
      const res = await axios.post(`${API}/api/credits/add?amount=100`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('100 credits added! Link copied: careervibe.app/ref/ALEX123');
      setCredits(res.data.new_balance);
      fetchCredits();
    } catch (e) { toast.error('Failed to add credits'); }
  };

  const used = creditsData?.used || 0;
  const chartData = [
    { name: 'Resume Optimization', value: 120, color: '#F97316' },
    { name: 'Job Applications', value: 80, color: '#7C3AED' },
    { name: 'AI Insights', value: 35, color: '#16A34A' },
    { name: 'Career Path', value: 15, color: '#F59E0B' },
    { name: 'Others', value: 8, color: '#9CA3AF' },
  ];

  const filteredJobs = filter === 'all' ? jobs :
    filter === 'remote' ? jobs.filter(j => j.work_type?.toLowerCase() === 'remote') :
    filter === 'onsite' ? jobs.filter(j => j.work_type?.toLowerCase() === 'on-site') :
    filter === 'hybrid' ? jobs.filter(j => j.work_type?.toLowerCase() === 'hybrid') : jobs;

  const searchedJobs = search
    ? filteredJobs.filter(j => j.title?.toLowerCase().includes(search.toLowerCase()) || j.company?.toLowerCase().includes(search.toLowerCase()))
    : filteredJobs;

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="Find Jobs & Credits" />
      <div className="max-w-[1200px] mx-auto px-6 py-6">
        <div className="flex items-start gap-6">
          {/* Main */}
          <div className="flex-1 min-w-0">
            {/* Credits Overview */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-gray-900">Your Career Credits</h3>
                  <span className="w-4 h-4 rounded-full border border-gray-300 text-gray-400 flex items-center justify-center text-[10px] font-bold cursor-help">?</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toast.info('Purchase credits coming soon!')}
                    className="flex items-center gap-1.5 bg-orange-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-orange-600 transition-colors duration-150"
                    data-testid="buy-credits-btn"
                  >
                    <Zap className="w-3 h-3" /> Buy More Credits
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-600" data-testid="credits-remaining">{credits?.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">Credits Remaining</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">1,000</p>
                  <p className="text-xs text-gray-500">Total Credits</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{Math.max(0, 1000 - (credits || 1000))}</p>
                  <p className="text-xs text-gray-500">Credits Used</p>
                </div>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: `${((credits || 1000) / 1000) * 100}%` }} />
              </div>
            </div>

            {/* Referral Banner */}
            <div
              className="bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-200 rounded-2xl p-4 mb-5 cursor-pointer hover:shadow-sm transition-shadow duration-150"
              onClick={handleReferral}
            >
              <div className="flex items-center gap-3">
                <Gift className="w-6 h-6 text-orange-500 flex-shrink-0" />
                <div>
                  <p className="text-sm font-bold text-gray-900">Daily Credit Boost</p>
                  <p className="text-xs text-gray-600">Share with friends and get <span className="text-orange-600 font-semibold">100 free credits</span></p>
                </div>
                <button className="ml-auto text-xs bg-orange-500 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-orange-600 transition-colors duration-150">
                  Share & Earn
                </button>
              </div>
            </div>

            {/* Jobs */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{searchedJobs.length} Jobs Matched For You <span className="text-orange-500">✦</span></h3>
              <button
                onClick={fetchJobs}
                className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors duration-150"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-analyze Matches
              </button>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search job titles, companies..."
                  className="w-full pl-8 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
              </div>
              {[{ k: 'all', l: 'All Types' }, { k: 'remote', l: 'Remote' }, { k: 'hybrid', l: 'Hybrid' }, { k: 'onsite', l: 'On-site' }].map(f => (
                <button
                  key={f.k}
                  onClick={() => setFilter(f.k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 ${
                    filter === f.k ? 'bg-orange-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {f.l}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 h-32 animate-pulse" />)}
              </div>
            ) : (
              <div className="space-y-3">
                {searchedJobs.slice(0, 8).map(job => (
                  <div key={job.id}>
                    <JobCard job={job} onSave={handleSave} onApply={handleApply} />
                  </div>
                ))}
              </div>
            )}

            {/* Credits Cost Bar */}
            <div className="mt-5 bg-white border border-gray-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-700 mb-3">How Credits Work</p>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {[
                  { label: 'View Job', cost: '2' },
                  { label: 'Apply', cost: '10' },
                  { label: 'AI Resume', cost: '120' },
                  { label: 'Cover Letter', cost: '60' },
                  { label: 'ATS Analysis', cost: '75' },
                  { label: 'Career Path', cost: '100' },
                ].map(item => (
                  <div key={item.label} className="text-center bg-gray-50 rounded-lg p-2">
                    <p className="text-sm font-bold text-orange-600">{item.cost}</p>
                    <p className="text-[10px] text-gray-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Credits Breakdown */}
          <div className="hidden xl:block w-64 flex-shrink-0 space-y-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Credit Usage</h4>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={chartData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value">
                      {chartData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => [`${v} credits`, '']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1.5">
                {chartData.map(d => (
                  <div key={d.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                      <span className="text-[10px] text-gray-600">{d.name}</span>
                    </div>
                    <span className="text-[10px] font-semibold text-gray-700">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upgrade */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-4">
              <p className="text-sm font-bold text-gray-900 mb-2">Unlock More. Achieve More.</p>
              <ul className="space-y-1.5 mb-3">
                {['3,000 credits every month', 'Unlimited job applications', 'AI Resume Optimization', 'Advanced career insights', 'Priority support'].map(b => (
                  <li key={b} className="flex items-center gap-1.5 text-[11px] text-gray-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />{b}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => toast.info('Premium plans coming soon!')}
                className="w-full py-2.5 bg-orange-500 text-white rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150"
              >
                Upgrade Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
