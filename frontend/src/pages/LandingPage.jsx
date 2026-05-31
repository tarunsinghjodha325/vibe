import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles, CheckCircle, Upload, ChevronRight, Star, ArrowRight,
  Target, TrendingUp, FileText, Users, Zap, BarChart3
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function LandingPage() {
  const navigate = useNavigate();
  const { setPendingResume } = useApp();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Store pending resume and redirect to signup
    setPendingResume(file);
    toast.success('Resume selected! Create your account to continue.');
    navigate('/signup');
  };

  const stats = [
    { label: 'Matched Jobs', value: '28' },
    { label: 'Applications', value: '7' },
    { label: 'Interviews', value: '3' },
    { label: 'Saved Jobs', value: '12' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">CareerVibe</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a href="#how-it-works" className="hover:text-gray-900 transition-colors duration-150">How It Works</a>
            <a href="#features" className="hover:text-gray-900 transition-colors duration-150">AI Job Match</a>
            <a href="#career-growth" className="hover:text-gray-900 transition-colors duration-150">Career Growth</a>
            <button
              onClick={() => navigate('/dashboard')}
              className="hover:text-gray-900 transition-colors duration-150"
            >
              Resume & LinkedIn
            </button>
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-gray-900 transition-colors duration-150">
                Resources
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute left-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                <a href="#interview-prep" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-xl">Interview Prep</a>
                <a href="#salary-insights" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50">Salary Insights</a>
                <a href="#skill-gap" className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-xl">Skill Gap Analyzer</a>
              </div>
            </div>
            <a href="#pricing" className="hover:text-gray-900 transition-colors duration-150">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/login')} className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors duration-150">Log In</button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-orange-600 transition-colors duration-150"
            >
              Get Started Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-bg py-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered Career Platform
              </div>
              <h1 className="text-5xl font-bold text-white leading-tight mb-4">
                Find the Right Job.<br />
                <span className="text-orange-400">Build the Right Career.</span>
              </h1>
              <p className="text-orange-200/80 text-lg mb-8 leading-relaxed">
                Upload your resume and let AI match you with the best opportunities,
                guide your career growth, and help you become more competitive.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Perfect job matches as per your resume',
                  'AI career guidance and personalized roadmap',
                  'Resume & LinkedIn optimization to get hired faster',
                  'Skill gap analysis and smart learning recommendations',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-orange-100 text-sm">
                    <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 mb-6">
                <label
                  htmlFor="hero-resume-upload"
                  className="flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold cursor-pointer hover:bg-orange-600 transition-colors duration-150"
                  data-testid="hero-upload-resume-btn"
                >
                  <Upload className="w-4 h-4" />
                  Upload Your Resume
                  <input
                    ref={fileInputRef}
                    id="hero-resume-upload"
                    type="file"
                    accept=".pdf,.docx,.doc,.txt"
                    className="hidden"
                    onChange={handleResumeUpload}
                  />
                </label>
                <button
                  onClick={() => navigate('/signup')}
                  className="flex items-center gap-2 border-2 border-orange-300/50 text-orange-200 px-6 py-3 rounded-xl font-semibold hover:border-orange-300 hover:text-white transition-colors duration-150"
                >
                  Explore Career Paths <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <p className="text-orange-300/60 text-xs mb-5">Get matched jobs in 60 seconds</p>
              {/* Social Proof */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['R', 'S', 'A', 'M', 'P'].map((l, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-orange-900 flex items-center justify-center text-xs font-bold" style={{ backgroundColor: ['#F97316','#7C3AED','#16A34A','#F59E0B','#3B82F6'][i] }}>
                      <span className="text-white">{l}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-orange-200/70 text-xs">Loved by <span className="font-semibold text-white">50,000+</span> professionals</p>
                </div>
              </div>
            </div>

            {/* Right - Floating Card Preview */}
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white rounded-2xl shadow-2xl p-5 border border-gray-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-gray-500">Top Match for You</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">94% Match</span>
                </div>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">S</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">Senior Product Manager</h3>
                    <p className="text-gray-500 text-xs">Stripe · Bangalore · Full-time</p>
                    <p className="text-orange-600 text-xs font-semibold">₹25L–₹45L PA</p>
                  </div>
                </div>
                <div className="mb-3">
                  <p className="text-xs text-gray-500 mb-1">Missing Skills</p>
                  <div className="flex gap-1 flex-wrap">
                    {['Data Analytics', 'A/B Testing', 'SQL'].map(s => (
                      <span key={s} className="text-[11px] text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-500">Profile Strength</span>
                    <span className="text-xs font-semibold text-green-600">72% Good</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '72%' }} />
                  </div>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5 mb-3">
                  <p className="text-xs text-purple-800 font-medium">Career Growth Tip</p>
                  <p className="text-[11px] text-purple-600 mt-0.5">Add SQL to your skills to increase match by 12%</p>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {stats.map(s => (
                    <div key={s.label} className="text-center bg-gray-50 rounded-lg p-1.5">
                      <div className="text-base font-bold text-orange-600">{s.value}</div>
                      <div className="text-[9px] text-gray-500">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 mb-2">SIMPLE STEPS, POWERFUL RESULTS</p>
            <h2 className="text-3xl font-bold text-gray-900">How CareerVibe Works</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: FileText, step: '01', title: 'Upload Your Resume', desc: 'Upload your resume or import from LinkedIn to get started.', color: 'text-orange-500' },
              { icon: Target, step: '02', title: 'AI Finds Your Best Matches', desc: 'Our AI analyzes your skills and matches you with perfect jobs.', color: 'text-blue-500' },
              { icon: BarChart3, step: '03', title: 'Get Insights & Grow', desc: 'See match score, skill gaps and career growth recommendations.', color: 'text-purple-500' },
              { icon: Zap, step: '04', title: 'Apply & Get Hired', desc: 'Optimize your profile, apply with confidence and land interviews.', color: 'text-green-500' },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow duration-150 h-full">
                  <div className={`w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4 ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 mb-2 block">STEP {item.step}</span>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                    <ArrowRight className="w-5 h-5 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real People. Real Results. */}
      <section className="py-16 px-6 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Real People. Real Results. Powered by AI.</h2>
            <p className="text-gray-500">See how CareerVibe is helping professionals transform their careers.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '1', stepLabel: 'Find the Right Jobs', color: 'purple',
                title: 'From 3% to 90% Match',
                desc: 'Rohit uploaded his resume and discovered 28 highly relevant jobs.',
                before: '3%', after: '90%', label: 'Match Score',
                cta: '28 Best Matches Found', ctaStyle: 'bg-purple-100 text-purple-700',
                user: 'Rohit S.', role: 'Product Manager',
              },
              {
                step: '2', stepLabel: 'Build a Strong Profile', color: 'orange',
                title: 'Resume Optimized in Minutes',
                desc: "AI rewrote and optimized Neha's resume for better visibility.",
                before: '42', after: '91', label: 'Resume Score',
                cta: 'View Optimized Resume', ctaStyle: 'bg-orange-100 text-orange-700',
                user: 'Neha P.', role: 'Marketing Specialist',
              },
              {
                step: '3', stepLabel: 'Clear Career Direction', color: 'green',
                title: 'Confused to Confident',
                desc: 'AI Coach helped Arjun choose the right career path and skills to learn.',
                isCareerPath: true,
                cta: 'View My Career Roadmap', ctaStyle: 'bg-green-600 text-white',
                user: 'Arjun M.', role: 'Operations Executive',
              },
            ].map((card, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow duration-150">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    card.color === 'purple' ? 'bg-purple-50 text-purple-700' :
                    card.color === 'orange' ? 'bg-orange-50 text-orange-700' :
                    'bg-green-50 text-green-700'
                  }`}>{card.step} {card.stepLabel}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
                <p className="text-gray-600 text-sm mb-5">{card.desc}</p>
                {card.isCareerPath ? (
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <p className="text-xs text-gray-500 mb-3">Recommended Path</p>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium">Data Analyst</span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">Senior Data Analyst</span>
                    </div>
                    <div className="mt-1 pl-8">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                        <span>Analytics Manager</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1 bg-gray-50 rounded-xl p-3 text-center">
                      <p className="text-[10px] text-gray-400 mb-1">{card.label}</p>
                      <p className="text-2xl font-bold text-red-400">{card.before}</p>
                      <p className="text-[10px] text-gray-400">Before</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <div className="flex-1 bg-white border border-green-200 rounded-xl p-3 text-center">
                      <p className="text-[10px] text-gray-400 mb-1">{card.label}</p>
                      <p className="text-2xl font-bold text-green-600">{card.after}</p>
                      <p className="text-[10px] text-gray-400">After</p>
                    </div>
                  </div>
                )}
                <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors duration-150 ${card.ctaStyle}`}>
                  {card.cta}
                </button>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                    <Users className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">{card.user}</p>
                    <p className="text-[10px] text-gray-500">{card.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose Your Path */}
      <section id="features" className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Choose Your Path, We'll Guide You</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Target, title: 'Find Perfect Job Matches',
                badge: 'Most Popular', badgeStyle: 'bg-orange-500 text-white',
                color: 'border-orange-200',
                iconBg: 'bg-orange-50 text-orange-500',
                features: ['High match scores', 'Personalized job recommendations', 'Real-time job updates'],
                cta: 'Find Matches Now', ctaStyle: 'bg-orange-500 text-white hover:bg-orange-600',
                onClick: () => navigate('/signup'),
              },
              {
                icon: TrendingUp, title: 'Get Career Guidance',
                iconBg: 'bg-purple-50 text-purple-500',
                color: 'border-gray-200',
                features: ['Discover best career paths', 'Skill gap and learning roadmap', 'Career change guidance'],
                cta: 'Explore Career Paths', ctaStyle: 'border-2 border-purple-500 text-purple-600 hover:bg-purple-50',
                onClick: () => navigate('/signup'),
              },
              {
                icon: FileText, title: 'Build Winning Profile',
                iconBg: 'bg-green-50 text-green-500',
                color: 'border-gray-200',
                features: ['ATS-friendly resume review', 'LinkedIn profile optimization', 'Increase interview chances'],
                cta: 'Optimize Profile', ctaStyle: 'border-2 border-green-500 text-green-600 hover:bg-green-50',
                onClick: () => navigate('/signup'),
              },
            ].map((card, i) => (
              <div key={i} className={`border-2 ${card.color} rounded-2xl p-6 hover:shadow-md transition-shadow duration-150 relative`}>
                {card.badge && (
                  <span className={`absolute top-4 right-4 text-xs px-2 py-1 rounded-full font-semibold ${card.badgeStyle}`}>
                    {card.badge}
                  </span>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${card.iconBg}`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">{card.title}</h3>
                <ul className="space-y-2 mb-6">
                  {card.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={card.onClick}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors duration-150 ${card.ctaStyle}`}
                >
                  {card.cta} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 hero-bg">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Find Your Dream Job?</h2>
          <p className="text-orange-200 mb-8">Join 50,000+ professionals who have boosted their careers with CareerVibe.</p>
          <button
            onClick={() => navigate('/signup')}
            className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-colors duration-150"
          >
            Get Started Free →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-6 h-6 bg-orange-500 rounded-md flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-white" />
          </div>
          <span className="font-bold text-white">CareerVibe</span>
        </div>
        <p className="text-sm">© 2024 CareerVibe. All rights reserved.</p>
      </footer>
    </div>
  );
}
