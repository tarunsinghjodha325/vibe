import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, TrendingUp, FileText, CheckCircle, Shield, Star, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { toast } from 'sonner';

export default function WelcomePage() {
  const navigate = useNavigate();
  const { user, uploadResume, setResumeUploaded, completeOnboarding } = useApp();
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);
  const firstName = user?.full_name?.split(' ')[0] || 'Alex';

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      toast.loading('Analyzing your resume...');
      await uploadResume(file);
      toast.dismiss();
      toast.success('Resume analyzed! Finding your best job matches...');
      navigate('/jobs');
    } catch (err) {
      toast.dismiss();
      toast.error('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleCareerGrowth = () => {
    navigate('/career-growth/setup');
  };

  const handleBuildResume = () => {
    toast.info('Resume builder coming soon!');
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header />
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="text-center mb-10 animate-fade-in-up">
          <p className="text-xs font-semibold text-orange-500 mb-2">✦ Welcome to CareerVibe, {firstName}! 👋</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">What would you like help with today?</h1>
          <p className="text-gray-500 text-sm">Choose your goal and we'll personalize your experience.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {/* Card 1 - Find Matching Jobs */}
          <div className="bg-white border-2 border-orange-200 rounded-2xl p-6 hover:shadow-md transition-shadow duration-150 relative">
            <span className="absolute top-4 right-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Most Popular</span>
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-orange-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Find Matching Jobs</h3>
            <p className="text-sm text-gray-600 mb-4">
              Upload your resume and get AI-matched jobs that fit your skills and experience.
            </p>
            <ul className="space-y-2 mb-6">
              {['Get highly relevant job matches', 'See match scores and insights', 'Apply directly to top opportunities'].map(item => (
                <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                  <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <label
              htmlFor="welcome-resume-upload"
              className="flex items-center justify-center gap-2 w-full py-2.5 bg-orange-500 text-white rounded-xl text-sm font-semibold cursor-pointer hover:bg-orange-600 transition-colors duration-150"
              data-testid="welcome-upload-resume-btn"
            >
              {uploading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </span>
              ) : (
                <><Upload className="w-4 h-4" /> Upload Resume</>
              )}
              <input
                id="welcome-resume-upload"
                type="file" accept=".pdf,.docx,.doc,.txt"
                className="hidden"
                onChange={handleResumeUpload}
                disabled={uploading}
              />
            </label>
            <p className="text-[10px] text-gray-400 text-center mt-2">PDF, DOCX (Max 5MB)</p>
          </div>

          {/* Card 2 - Grow My Career */}
          <div className="bg-white border-2 border-gray-200 hover:border-purple-200 rounded-2xl p-6 hover:shadow-md transition-all duration-150">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Grow My Career</h3>
            <p className="text-sm text-gray-600 mb-4">
              Get personalized career guidance, explore paths, and build in-demand skills.
            </p>
            <ul className="space-y-2 mb-6">
              {['Discover the right career path', 'Get AI-powered career guidance', 'Receive a personalized roadmap'].map(item => (
                <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                  <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={handleCareerGrowth}
              className="w-full py-2.5 border-2 border-purple-500 text-purple-600 rounded-xl text-sm font-semibold hover:bg-purple-50 transition-colors duration-150"
              data-testid="welcome-career-growth-btn"
            >
              Explore Career Paths →
            </button>
          </div>

          {/* Card 3 - Build Resume */}
          <div className="bg-white border-2 border-gray-200 hover:border-green-200 rounded-2xl p-6 hover:shadow-md transition-all duration-150">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <FileText className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Build My Resume</h3>
            <p className="text-sm text-gray-600 mb-4">
              Create or optimize your resume to stand out and get more interview calls.
            </p>
            <ul className="space-y-2 mb-6">
              {['AI resume builder from scratch', 'ATS-friendly resume templates', 'Optimize for better shortlisting'].map(item => (
                <li key={item} className="flex items-start gap-2 text-xs text-gray-600">
                  <CheckCircle className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={handleBuildResume}
              className="w-full py-2.5 bg-green-500 text-white rounded-xl text-sm font-semibold hover:bg-green-600 transition-colors duration-150"
              data-testid="welcome-build-resume-btn"
            >
              Start Resume Builder
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-400" />
            <p className="text-xs text-gray-500"><span className="font-semibold">100% Safe & Secure</span> — Your data is encrypted and never shared with anyone.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="flex -space-x-1.5">{['A','B','C'].map((l,i) => <div key={i} className="w-6 h-6 rounded-full border border-white flex items-center justify-center text-[9px] font-bold text-white" style={{backgroundColor: ['#F97316','#7C3AED','#16A34A'][i]}}>{l}</div>)}</div>
              <span className="text-xs text-gray-500">50,000+ professionals</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-semibold text-gray-700">4.8/5</span>
              <span className="text-xs text-gray-400">Google</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-semibold text-gray-700">4.7/5</span>
              <span className="text-xs text-gray-400">G2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
