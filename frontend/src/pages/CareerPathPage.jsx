import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight, Edit2, Check, X, RefreshCw, BookOpen,
  TrendingUp, Briefcase, Users, FileText, ArrowRight, MapPin
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { toast } from 'sonner';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

export default function CareerPathPage() {
  const { user, token, targetRole, updateTargetRole } = useApp();
  const navigate = useNavigate();
  const [careerData, setCareerData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [reanalyzing, setReanalyzing] = useState(false);

  const fetchCareerPath = async () => {
    try {
      const res = await axios.get(`${API}/api/career-path`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCareerData(res.data);
      setEditValue(res.data.target_role || '');
    } catch (e) {
      toast.error('Failed to load career path');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (token) fetchCareerPath(); }, [token]);

  const handleSaveRole = async () => {
    if (!editValue.trim()) return;
    setIsEditing(false);
    setReanalyzing(true);
    try {
      await updateTargetRole(editValue);
      setTimeout(async () => {
        await fetchCareerPath();
        setReanalyzing(false);
        toast.success('Career path updated!');
      }, 1500);
    } catch (e) {
      setReanalyzing(false);
      toast.error('Failed to update');
    }
  };

  const path = careerData?.path;
  const steps = path?.steps || [];
  const skillGaps = path?.skill_gaps || [];
  const courses = path?.courses || [];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="Career Path" subtitle="Explore personalized career transitions, skill gaps, and growth opportunities." />

      <div className="max-w-[1200px] mx-auto px-6 py-6">
        {/* Target Role Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs text-gray-500 mb-1">Target Role</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      value={editValue}
                      onChange={e => setEditValue(e.target.value)}
                      className="flex-1 text-lg font-bold text-gray-900 border-b-2 border-orange-500 bg-transparent focus:outline-none"
                      autoFocus
                      onKeyDown={e => e.key === 'Enter' && handleSaveRole()}
                    />
                    <button onClick={handleSaveRole} className="p-1 text-green-600 hover:bg-green-50 rounded"><Check className="w-4 h-4" /></button>
                    <button onClick={() => setIsEditing(false)} className="p-1 text-gray-400 hover:bg-gray-50 rounded"><X className="w-4 h-4" /></button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-gray-900">
                      {reanalyzing ? 'Re-analyzing...' : (careerData?.target_role || 'Lead CX & Operations Specialist')}
                    </h2>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 border border-gray-200 px-2 py-1 rounded-lg hover:bg-gray-50 transition-colors duration-150"
                    >
                      <Edit2 className="w-3 h-3" /> Edit
                    </button>
                    {reanalyzing && <RefreshCw className="w-4 h-4 text-orange-500 animate-spin" />}
                  </div>
                )}
              </div>
              <div className="flex gap-2 mt-2">
                {['High Growth', 'In-Demand', 'Great Match'].map(tag => (
                  <span key={tag} className="text-[10px] bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs text-gray-500 mb-1">Overall Match</p>
              <p className="text-2xl font-bold text-orange-500">{path?.steps?.[path.steps.length-1]?.match || 78}%</p>
              <p className="text-xs text-gray-500">Strong Potential</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main - 3 cols */}
          <div className="lg:col-span-3 space-y-6">
            {/* Career Path Progression */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h3 className="font-semibold text-gray-900 mb-5">Career Path Progression</h3>
              <div className="flex items-stretch gap-2 overflow-x-auto pb-2">
                {steps.map((step, i) => (
                  <React.Fragment key={i}>
                    <div className={`flex-1 min-w-[140px] rounded-xl p-3 border-2 ${
                      step.is_current ? 'border-orange-400 bg-orange-50' : 'border-gray-200 bg-white'
                    }`}>
                      {step.is_current && (
                        <div className="flex items-center gap-1 mb-1">
                          <MapPin className="w-3 h-3 text-orange-500" />
                          <span className="text-[9px] text-orange-600 font-semibold uppercase tracking-wide">You are here</span>
                        </div>
                      )}
                      <p className="text-xs font-semibold text-gray-900 mb-2">{step.role}</p>
                      {!step.is_current && (
                        <>
                          <div className="h-1 bg-gray-100 rounded-full overflow-hidden mb-1">
                            <div className="h-full bg-orange-400 rounded-full" style={{ width: `${step.match}%` }} />
                          </div>
                          <p className="text-[10px] text-gray-500">{step.match}% Match</p>
                        </>
                      )}
                    </div>
                    {i < steps.length - 1 && (
                      <div className="flex items-center flex-shrink-0">
                        <ArrowRight className="w-4 h-4 text-gray-300" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-orange-500" />
                  <span className="text-xs text-gray-600">Average Time to Reach Target: <span className="font-semibold">{path?.time || '18–24 Months'}</span></span>
                </div>
                <button className="text-xs text-orange-500 font-medium hover:text-orange-600">View Similar Journeys →</button>
              </div>
            </div>

            {/* 3-column bottom */}
            <div className="grid md:grid-cols-3 gap-4">
              {/* Skill Gap */}
              <div className="bg-white border border-gray-200 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-900">Skill Gap Analysis</h4>
                  <button className="text-[10px] text-orange-500">Full Report →</button>
                </div>
                <p className="text-xs text-gray-600 mb-3">You have <span className="font-semibold text-gray-900">11/15</span> key skills for this role.</p>
                <div className="space-y-2.5">
                  {skillGaps.map(gap => (
                    <div key={gap.skill}>
                      <div className="flex justify-between mb-0.5">
                        <span className="text-[11px] text-gray-700">{gap.skill}</span>
                        <span className="text-[11px] text-gray-500">{gap.current}/{gap.max}</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            gap.current >= gap.max ? 'bg-green-500' :
                            gap.current >= 3 ? 'bg-orange-400' : 'bg-red-400'
                          }`}
                          style={{ width: `${(gap.current / gap.max) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Roadmap */}
              <div className="bg-white border border-gray-200 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-900">Learning Roadmap</h4>
                  <button className="text-[10px] text-orange-500">Full Roadmap →</button>
                </div>
                <div className="space-y-3">
                  {courses.map((course, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${
                        i === 0 ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>{i+1}</span>
                      <div className="flex-1">
                        <p className="text-[11px] font-medium text-gray-900 line-clamp-2">{course.title}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                          <span className="text-[10px] text-gray-500">{course.platform}</span>
                          <span className="text-yellow-500 text-[10px]">★ {course.rating}</span>
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                            course.impact === 'High' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                          }`}>{course.impact}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Best Actions */}
              <div className="bg-white border border-gray-200 rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-gray-900">Next Best Actions</h4>
                  <button className="text-[10px] text-orange-500">See All →</button>
                </div>
                <div className="space-y-3">
                  {[
                    { icon: FileText, text: 'Optimize Your Resume', sub: 'Highlight relevant skills for target role', color: 'text-blue-500 bg-blue-50' },
                    { icon: BookOpen, text: 'Build Relevant Skills', sub: 'Start 2 recommended courses', color: 'text-purple-500 bg-purple-50' },
                    { icon: Briefcase, text: 'Apply to Matching Jobs', sub: '12 new job matches found', color: 'text-orange-500 bg-orange-50' },
                    { icon: Users, text: 'Connect with Mentors', sub: 'Get guidance from industry experts', color: 'text-green-500 bg-green-50' },
                  ].map(action => (
                    <button
                      key={action.text}
                      onClick={() => action.text === 'Apply to Matching Jobs' ? navigate('/jobs') : action.text === 'Optimize Your Resume' ? navigate('/find-jobs') : navigate('/ai-coach')}
                      className="flex items-center gap-2 w-full text-left hover:bg-gray-50 p-1 rounded-lg transition-colors duration-150"
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${action.color}`}>
                        <action.icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-medium text-gray-900">{action.text}</p>
                        <p className="text-[10px] text-gray-500 truncate">{action.sub}</p>
                      </div>
                      <ChevronRight className="w-3 h-3 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Role Insights */}
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Role Insights</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wide">Average Salary</p>
                  <p className="text-sm font-bold text-gray-900">{path?.salary_min || '$95K'}–{path?.salary_max || '$130K'}</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wide">Demand</p>
                  <span className="text-xs font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">{path?.demand || 'High'}</span>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wide">Job Growth</p>
                  <p className="text-sm font-bold text-gray-900">{path?.growth || '15%'} <span className="font-normal text-gray-500 text-xs">(Next 5 years)</span></p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wide">Top Locations</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {(path?.locations || ['Remote', 'New York', 'SF']).map(l => (
                      <span key={l} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{l}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wide">Top Industries</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {(path?.industries || ['SaaS', 'E-commerce', 'Fintech']).map(ind => (
                      <span key={ind} className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded">{ind}</span>
                    ))}
                  </div>
                </div>
              </div>
              <button className="w-full mt-3 text-xs text-orange-500 font-medium py-2 border border-orange-200 rounded-lg hover:bg-orange-50 transition-colors duration-150">
                View Full Market Insights →
              </button>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-4">
              <p className="text-xs font-bold text-gray-900 mb-1">✦ Ready to accelerate your career?</p>
              <p className="text-[11px] text-gray-600 mb-3">Get personalized coaching, interview prep, and insider insights.</p>
              <button
                onClick={() => navigate('/ai-coach')}
                className="w-full py-2.5 bg-orange-500 text-white rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150"
              >
                Start AI Career Coaching →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
