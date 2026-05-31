import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, CheckCircle, TrendingUp, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { toast } from 'sonner';

const SITUATIONS = [
  { id: 'student', icon: '🎓', label: "I'm a student", sub: 'Exploring career options' },
  { id: 'starting', icon: '💼', label: "I'm starting my career", sub: '0–2 years of experience' },
  { id: 'experienced', icon: '🏆', label: "I'm an experienced professional", sub: '2+ years of experience' },
  { id: 'changing', icon: '🔄', label: "I'm changing careers", sub: 'Switching to a new field' },
  { id: 'advancing', icon: '📈', label: "I'm aiming for advancement", sub: 'Looking for growth & promotions' },
];

const PATHS = [
  { title: 'Product Management', growth: 'High growth', salary: '$120K–$180K', color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { title: 'Data & Analytics', growth: 'High growth', salary: '$110K–$160K', color: 'bg-purple-50 border-purple-200 text-purple-700' },
  { title: 'UX / UI Design', growth: 'High growth', salary: '$90K–$130K', color: 'bg-pink-50 border-pink-200 text-pink-700' },
  { title: 'Software Development', growth: 'High growth', salary: '$100K–$150K', color: 'bg-green-50 border-green-200 text-green-700' },
];

export default function CareerGrowthOnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding } = useApp();
  const [selected, setSelected] = useState('experienced');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    try {
      await completeOnboarding(selected, selected, '');
      toast.success('Profile updated!');
      navigate('/career-path');
    } catch (e) {
      toast.error('Failed to save. Continuing...');
      navigate('/career-path');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="Career Growth Onboarding" subtitle="Tell us about yourself" />
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Step Progress */}
        <div className="flex items-center gap-2 mb-8">
          {[
            { n: 1, label: 'Tell us about yourself' },
            { n: 2, label: 'Your goals' },
            { n: 3, label: 'Get your roadmap' },
          ].map((step, i) => (
            <React.Fragment key={step.n}>
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  step.n === 1 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>{step.n}</div>
                <span className={`text-xs font-medium ${
                  step.n === 1 ? 'text-purple-600' : 'text-gray-400'
                }`}>{step.label}</span>
              </div>
              {i < 2 && <div className="flex-1 h-px bg-gray-200" />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                Great choice! 🚀 Let's build your ideal career path.
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Answer a few questions and we'll create a personalized roadmap for you.
              </p>

              <p className="text-sm font-semibold text-gray-900 mb-1">What's your current situation?</p>
              <p className="text-xs text-gray-500 mb-4">This helps us personalize your career guidance.</p>

              <div className="grid sm:grid-cols-2 gap-3">
                {SITUATIONS.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setSelected(s.id)}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all duration-150 ${
                      selected === s.id
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <span className="text-2xl">{s.icon}</span>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${selected === s.id ? 'text-purple-900' : 'text-gray-900'}`}>{s.label}</p>
                      <p className={`text-[11px] ${selected === s.id ? 'text-purple-600' : 'text-gray-500'}`}>{s.sub}</p>
                    </div>
                    {selected === s.id && (
                      <CheckCircle className="w-4 h-4 text-purple-600 flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={handleContinue}
                disabled={loading}
                className="w-full mt-6 py-3 bg-purple-600 text-white rounded-xl font-semibold text-sm hover:bg-purple-700 transition-colors duration-150 disabled:opacity-50"
                data-testid="onboarding-continue-btn"
              >
                {loading ? 'Saving...' : 'Continue →'}
              </button>
            </div>

            {/* Popular Career Paths */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Popular Career Paths</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {PATHS.map(p => (
                  <div key={p.title} className={`border rounded-xl p-3 ${p.color}`}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-semibold">{p.title}</p>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                    <p className="text-[10px]">{p.growth} · {p.salary}</p>
                  </div>
                ))}
              </div>
              <button
                onClick={() => toast.info('Career assessment coming soon!')}
                className="w-full mt-4 py-2.5 border-2 border-purple-300 text-purple-600 rounded-xl text-sm font-semibold hover:bg-purple-50 transition-colors duration-150"
              >
                ✦ Take Career Assessment
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-4">
            {/* Why Plan */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h4 className="font-semibold text-gray-900 mb-3">Why plan your career?</h4>
              <ul className="space-y-2">
                {[
                  'Get personalized career roadmap',
                  'Discover in-demand skills',
                  'Explore high-growth roles',
                  'Stay ahead with future insights',
                  'Achieve your goals faster'
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                    <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Top In-Demand Roles */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h4 className="font-semibold text-gray-900 mb-3">Top In-Demand Roles</h4>
              <div className="space-y-2.5">
                {[
                  { role: 'Product Manager', salary: '$120K–$180K' },
                  { role: 'Data Scientist', salary: '$110K–$160K' },
                  { role: 'UX Designer', salary: '$90K–$130K' },
                  { role: 'Software Engineer', salary: '$100K–$150K' },
                  { role: 'Growth Manager', salary: '$90K–$140K' },
                ].map(r => (
                  <div key={r.role} className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-800">{r.role}</span>
                    <span className="text-[10px] text-gray-500">{r.salary}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Coach Widget */}
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <MessageSquare className="w-4 h-4 text-orange-500" />
                <h4 className="text-sm font-semibold text-gray-900">AI Career Coach</h4>
              </div>
              <p className="text-xs text-gray-600 mb-3">Not sure what career fits you best? Ask the AI coach!</p>
              <button
                onClick={() => navigate('/ai-coach')}
                className="w-full py-2 bg-orange-500 text-white rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150"
              >
                Ask Career Coach
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
