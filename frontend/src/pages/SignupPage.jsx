import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, User, Mail, Lock, Eye, EyeOff, Shield, Target, TrendingUp, FileText, Star, Upload, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function SignupPage() {
  const navigate = useNavigate();
  const { signup, uploadResume, pendingResume, setPendingResume, theme, toggleTheme } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password) { toast.error('Please fill all required fields'); return; }
    if (password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    if (password !== confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const user = await signup(fullName, email, password);
      // If there's a pending resume from landing page, upload it
      if (pendingResume) {
        try {
          toast.loading('Analyzing your resume...');
          await uploadResume(pendingResume);
          setPendingResume(null);
          toast.dismiss();
          toast.success('Resume analyzed! Redirecting to your dashboard...');
          navigate('/dashboard');
        } catch (err) {
          toast.dismiss();
          toast.error('Resume upload failed, but account created!');
          navigate('/welcome');
        }
      } else {
        toast.success(`Welcome to CareerVibe, ${user.full_name?.split(' ')[0]}!`);
        navigate('/welcome');
      }
    } catch (e) {
      toast.error(e?.response?.data?.detail || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Panel */}
      <div className="hero-bg flex flex-col justify-between p-10 hidden lg:flex">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-lg">CareerVibe</span>
        </div>
        <div>
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 text-orange-300 text-xs px-3 py-1.5 rounded-full mb-6">
            <Sparkles className="w-3 h-3" /> AI Career Growth Platform
          </div>
          <h2 className="text-4xl font-bold text-white mb-2">
            Find the Right Job.<br />
            <span className="text-orange-400">Build the Right Career.</span>
          </h2>
          <p className="text-orange-200/70 text-sm leading-relaxed mb-8">
            Upload your resume and let AI guide you with perfect job matches, career insights and growth opportunities — all in one place.
          </p>
          {[{ icon: Target, text: 'AI Job Match', sub: 'Get highly relevant job matches from company career pages and trusted job portals.', color: 'text-orange-400' },
            { icon: TrendingUp, text: 'Career Growth Guidance', sub: "Not sure what's next? Get personalized AI career advice and roadmap.", color: 'text-purple-400' },
            { icon: FileText, text: 'Resume & LinkedIn Optimization', sub: 'Improve your resume and profile to stand out and get more interviews.', color: 'text-green-400' }]
            .map(item => (
              <div key={item.text} className="flex items-start gap-3 mb-5">
                <div className={`w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 ${item.color}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{item.text}</p>
                  <p className="text-orange-200/60 text-xs leading-relaxed">{item.sub}</p>
                </div>
              </div>
            ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {['A','B','C'].map((l,i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-orange-900 flex items-center justify-center text-xs font-bold" style={{backgroundColor: ['#F97316','#7C3AED','#16A34A'][i]}}>
                <span className="text-white">{l}</span>
              </div>
            ))}
          </div>
          <div>
            <div className="flex gap-0.5">{[1,2,3,4,5].map(i=><Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}</div>
            <p className="text-orange-200/70 text-xs">Trusted by <span className="text-white font-semibold">50,000+</span> professionals to grow their careers.</p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="bg-white flex items-center justify-center p-8 lg:p-12 overflow-y-auto relative">
        {/* Dark/Light Toggle */}
        <button
          onClick={toggleTheme}
          className="absolute top-6 right-6 p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors duration-150"
          data-testid="theme-toggle-signup"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-gray-600" />
          ) : (
            <Sun className="w-5 h-5 text-gray-600" />
          )}
        </button>
        
        <div className="w-full max-w-md animate-fade-in-up">
          {pendingResume && (
            <div className="mb-5 bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
              <Upload className="w-4 h-4 text-green-600" />
              <p className="text-xs text-green-700 font-medium">"{pendingResume.name}" ready to upload. Create your account to analyze it!</p>
            </div>
          )}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Create Account</h1>
            <p className="text-gray-500 text-sm">Start your journey to a better career.</p>
          </div>
          <button className="w-full flex items-center justify-center gap-3 border border-gray-300 text-gray-700 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-50 transition-colors duration-150 mb-5">
            <img src="https://www.google.com/favicon.ico" alt="G" className="w-4 h-4" />
            Continue with Google
          </button>
          <div className="relative flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                data-testid="signup-name-input"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                data-testid="signup-email-input"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                data-testid="signup-password-input"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type={showConfirm ? 'text' : 'password'} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                data-testid="signup-confirm-password-input"
              />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <button
              type="submit" disabled={loading}
              className="w-full bg-orange-500 text-white py-3 rounded-xl font-semibold text-sm hover:bg-orange-600 transition-colors duration-150 disabled:opacity-50"
              data-testid="signup-submit-btn"
            >
              {loading ? 'Creating account...' : 'Get Started Free →'}
            </button>
          </form>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            <Shield className="w-3.5 h-3.5 text-gray-400" />
            <p className="text-xs text-gray-400">No credit card required</p>
          </div>
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-orange-500 font-semibold hover:text-orange-600">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
