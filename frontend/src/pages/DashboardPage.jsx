import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle, TrendingUp, Zap, BarChart3, BookOpen, X,
  MessageSquare, ChevronRight, Target, Briefcase
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { MatchScoreCircle } from '../components/common/JobCard';
import { toast } from 'sonner';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

export default function DashboardPage() {
  const { user, token, credits, resumeUploaded, profile } = useApp();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [courses, setCourses] = useState([]);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [careerPath, setCareerPath] = useState(null);
  const firstName = user?.full_name?.split(' ')[0] || 'Alex';

  useEffect(() => {
    if (token) {
      fetchJobs();
      fetchCourses();
      fetchCareerPath();
    }
  }, [token]);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API}/api/jobs?tab=best&sort_by=best_match`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(res.data.jobs?.slice(0, 3) || []);
    } catch (e) {}
  };

  const fetchCourses = async () => {
    try {
      const res = await axios.get(`${API}/api/courses`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCourses(res.data.courses?.slice(0, 4) || []);
    } catch (e) {}
  };

  const fetchCareerPath = async () => {
    try {
      const res = await axios.get(`${API}/api/career-path`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCareerPath(res.data);
    } catch (e) {}
  };

  const userSkills = profile?.skills || ['Data Analysis', 'Product Strategy', 'SQL', 'Excel', 'Communication'];
  const currentRole = profile?.current_role || 'Business Analyst';
  const yearsExp = profile?.years_experience || 5.2;

  const skillGaps = [
    { skill: 'Advanced SQL', impact: 'High Impact', color: 'red' },
    { skill: 'Data Modeling', impact: 'High Impact', color: 'red' },
    { skill: 'Power BI', impact: 'Medium Impact', color: 'yellow' },
    { skill: 'A/B Testing', impact: 'Medium Impact', color: 'yellow' },
  ];

  const topSkills = [
    { name: 'Data Analysis', pct: 90 },
    { name: 'Product Strategy', pct: 85 },
    { name: 'SQL', pct: 80 },
    { name: 'Excel', pct: 75 },
    { name: 'Communication', pct: 70 },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title={`Good morning, ${firstName}! 👋`} subtitle="Here's your career overview" />

      <div className="max-w-[1200px] mx-auto px-6 py-6">
        {/* Resume Uploaded Banner */}
        {resumeUploaded && !bannerDismissed && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center justify-between mb-6 animate-fade-in">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-800">Resume uploaded successfully!</p>
                <p className="text-xs text-green-600">We've analyzed your resume and updated your profile insights.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-xs text-green-700 font-medium hover:text-green-800 px-3 py-1.5 bg-green-100 rounded-lg transition-colors duration-150">View Resume Review</button>
              <button
                onClick={() => setBannerDismissed(true)}
                className="p-1 hover:bg-green-100 rounded-lg transition-colors duration-150"
              >
                <X className="w-4 h-4 text-green-600" />
              </button>
            </div>
          </div>
        )}

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Resume Match Score */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 mb-3">Resume Match Score</p>
            <div className="flex items-center gap-3">
              <MatchScoreCircle score={82} size={56} />
              <div>
                <p className="text-sm font-bold text-green-700">Strong Profile</p>
                <p className="text-[10px] text-gray-500">Great job! Well-optimized.</p>
              </div>
            </div>
            <button onClick={() => navigate('/jobs')} className="mt-3 text-xs text-orange-500 font-medium hover:text-orange-600 transition-colors duration-150">
              Improve Further →
            </button>
          </div>

          {/* Top Skills */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-gray-500">Top Skills</p>
              <button className="text-[10px] text-orange-500">View All</button>
            </div>
            <div className="space-y-1.5">
              {topSkills.slice(0, 3).map(s => (
                <div key={s.name}>
                  <div className="flex justify-between mb-0.5">
                    <span className="text-[10px] text-gray-600">{s.name}</span>
                    <span className="text-[10px] font-semibold text-gray-700">{s.pct}%</span>
                  </div>
                  <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 rounded-full" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total Experience */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 mb-3">Total Experience</p>
            <p className="text-2xl font-bold text-gray-900">{yearsExp} <span className="text-sm font-normal text-gray-500">Years</span></p>
            <p className="text-xs text-gray-500 mt-1">Professional Experience</p>
            <p className="text-xs font-medium text-gray-700 mt-1">{currentRole}</p>
          </div>

          {/* Profile Visibility */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 mb-3">Profile Visibility</p>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-bold text-green-700">High</span>
            </div>
            <p className="text-[10px] text-gray-500">You're visible to recruiters</p>
            <button onClick={() => navigate('/profile')} className="mt-3 text-xs text-orange-500 font-medium hover:text-orange-600 transition-colors duration-150">
              Improve Visibility →
            </button>
          </div>
        </div>

        {/* 3-Column Section */}
        <div className="grid lg:grid-cols-5 gap-4 mb-6">
          {/* AI Job Matches - col span 2 */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 text-sm">AI Job Matches</h3>
              <button onClick={() => navigate('/jobs')} className="text-xs text-orange-500 font-medium hover:text-orange-600">View All Jobs →</button>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-2.5 mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-500" />
              <p className="text-xs font-medium text-orange-700">24 High Match Jobs — matched to your profile</p>
            </div>
            <div className="space-y-3">
              {jobs.map(job => (
                <div key={job.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-150 cursor-pointer" onClick={() => navigate('/jobs')}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: job.company_color || '#6B7280' }}>
                    {job.company?.[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-900 truncate">{job.title}</p>
                    <p className="text-[10px] text-gray-500">{job.company} · {job.work_type}</p>
                  </div>
                  <span className="text-xs font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded flex-shrink-0">{job.match_score}%</span>
                </div>
              ))}
            </div>
            <button onClick={() => navigate('/jobs')} className="w-full mt-3 text-xs text-orange-500 font-medium py-2 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors duration-150">
              View All Matched Jobs →
            </button>
          </div>

          {/* Career Growth - col span 2 */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 text-sm">Career Growth</h3>
              <button onClick={() => navigate('/career-path')} className="text-xs text-orange-500 font-medium hover:text-orange-600">View Roadmap →</button>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-3">
              <p className="text-xs text-purple-600">Next Target Role</p>
              <p className="text-sm font-bold text-purple-900 mt-0.5">Senior Business Analyst</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-purple-600">80% Match</span>
                <span className="text-xs text-gray-500">in 12–18 months</span>
              </div>
              <div className="h-1.5 bg-purple-100 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full" style={{ width: '80%' }} />
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-2">Skills to focus:</p>
              <div className="flex flex-wrap gap-1">
                {['Advanced SQL', 'Data Visualization', 'Stakeholder Management'].map(s => (
                  <span key={s} className="text-[10px] bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full">{s}</span>
                ))}
              </div>
            </div>
            <button
              onClick={() => navigate('/career-path')}
              className="w-full mt-3 text-xs text-purple-600 font-medium py-2 border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors duration-150"
            >
              Your Career Roadmap →
            </button>
          </div>

          {/* Skill Gap - col span 1 */}
          <div className="lg:col-span-1 bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 text-sm">Skill Gaps</h3>
              <button onClick={() => navigate('/career-path')} className="text-xs text-orange-500">View →</button>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-4 h-4 text-orange-500" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">8 Skills to Improve</p>
                <p className="text-[10px] text-gray-500">Focus to grow faster</p>
              </div>
            </div>
            <div className="space-y-2">
              {skillGaps.map(gap => (
                <div key={gap.skill} className="flex items-center justify-between">
                  <span className="text-[10px] text-gray-700">{gap.skill}</span>
                  <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${
                    gap.color === 'red' ? 'bg-red-50 text-red-600' : 'bg-yellow-50 text-yellow-600'
                  }`}>{gap.impact}</span>
                </div>
              ))}
            </div>
            <button
              onClick={() => navigate('/career-path')}
              className="w-full mt-3 text-xs text-orange-500 font-medium py-2 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors duration-150"
            >
              Start Learning →
            </button>
          </div>
        </div>

        {/* Recommended Learning */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 text-sm">Recommended Learning for You</h3>
            <button className="text-xs text-orange-500 font-medium hover:text-orange-600">View All Courses →</button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {courses.map(course => (
              <div key={course.id} className="border border-gray-100 rounded-xl p-3 hover:border-orange-200 hover:shadow-sm transition-all duration-150 cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-gray-500">{course.platform}</span>
                  <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full ${
                    course.impact === 'High Impact' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                  }`}>{course.impact}</span>
                </div>
                <p className="text-xs font-semibold text-gray-900 mb-1 line-clamp-2">{course.title}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-yellow-600">★ {course.rating}</span>
                  <span className="text-[10px] text-gray-500">{course.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Career Coach Widget */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-200 rounded-xl p-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">AI Career Coach</h3>
              <p className="text-xs text-gray-600 mb-3">Ask me anything about your career</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {["What are the best roles for my profile?", "How can I grow to the next level?", "What skills should I learn next?"].map(p => (
                  <button
                    key={p}
                    onClick={() => navigate('/ai-coach')}
                    className="text-[11px] bg-white border border-orange-200 text-orange-700 px-3 py-1.5 rounded-full hover:bg-orange-50 transition-colors duration-150"
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                onClick={() => navigate('/ai-coach')}
                className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150"
              >
                <MessageSquare className="w-3.5 h-3.5" /> Start Chatting →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
