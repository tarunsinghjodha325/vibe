import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, Shield, Zap, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { toast } from 'sonner';

export default function CareerGrowthSetupPage() {
  const navigate = useNavigate();
  const { uploadResume } = useApp();
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      toast.loading('Analyzing your resume...');
      await uploadResume(file);
      toast.dismiss();
      toast.success('Resume analyzed!');
      navigate('/career-growth/onboarding');
    } catch (err) {
      toast.dismiss();
      toast.error('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="Career Growth Setup" subtitle="Step 1 of 3" />
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Progress */}
        <div className="flex items-center gap-3 mb-10">
          {[1,2,3].map(step => (
            <div key={step} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step === 1 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-400'
              }`}>{step}</div>
              {step < 3 && <div className={`h-0.5 w-16 ${ step === 1 ? 'bg-purple-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
          <div className="ml-2">
            <span className="text-xs text-gray-500">Setup → Goals → Roadmap</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🌱</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Let's understand{' '}
            <span className="text-purple-600">where you are today</span>
          </h1>
          <p className="text-gray-500">
            Upload your resume to get personalized career analysis, skill gap insights, and a tailored growth roadmap.
          </p>
        </div>

        {/* Two Options */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Option 1 - Upload Resume */}
          <div className="relative bg-white border-2 border-purple-200 rounded-2xl p-6 hover:border-purple-400 hover:shadow-md transition-all duration-150">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">★ RECOMMENDED</span>
            </div>
            <div className="flex items-center justify-center mb-5">
              <div className="w-20 h-20 bg-purple-50 rounded-2xl flex items-center justify-center">
                <Upload className="w-10 h-10 text-purple-500" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">I have a resume</h3>
            <p className="text-sm text-gray-600 mb-5 text-center">
              Upload your current resume and let AI analyze your experience, skills, and role to create a personalized career roadmap.
            </p>
            <label
              htmlFor="setup-resume-upload"
              className="flex items-center justify-center gap-2 w-full py-3 bg-purple-600 text-white rounded-xl text-sm font-semibold cursor-pointer hover:bg-purple-700 transition-colors duration-150"
              data-testid="setup-upload-resume-btn"
            >
              {uploading ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Analyzing...</>
              ) : (
                <><Upload className="w-4 h-4" /> Upload Resume</>
              )}
              <input
                id="setup-resume-upload"
                type="file" accept=".pdf,.docx,.doc,.txt"
                className="hidden"
                onChange={handleResumeUpload}
                disabled={uploading}
              />
            </label>
            <div className="flex items-center justify-center gap-3 mt-3">
              <p className="text-[10px] text-gray-400">PDF, DOCX (Max 5MB)</p>
              <span className="text-gray-300">|</span>
              <div className="flex items-center gap-1">
                <Shield className="w-3 h-3 text-gray-400" />
                <p className="text-[10px] text-gray-400">Your data is secure</p>
              </div>
            </div>
          </div>

          {/* Option 2 - Build Resume */}
          <div className="bg-white border-2 border-green-200 rounded-2xl p-6 hover:border-green-400 hover:shadow-md transition-all duration-150">
            <div className="flex items-center justify-center mb-5">
              <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center">
                <FileText className="w-10 h-10 text-green-500" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">I don't have a resume</h3>
            <p className="text-sm text-gray-600 mb-5 text-center">
              No problem! Build a professional resume and get personalized career guidance along the way.
            </p>
            <button
              onClick={() => toast.info('Resume builder coming soon!')}
              className="flex items-center justify-center gap-2 w-full py-3 border-2 border-green-500 text-green-600 rounded-xl text-sm font-semibold hover:bg-green-50 transition-colors duration-150"
              data-testid="setup-build-resume-btn"
            >
              <FileText className="w-4 h-4" /> Build My Resume
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-3">Takes less than 5 minutes</p>
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-xs text-gray-600">Why upload your resume?</span>
          </div>
          {['Get accurate career assessment', 'See skill gaps & opportunities', 'Personalized role & salary insights'].map(b => (
            <span key={b} className="flex items-center gap-1 text-xs text-gray-600 bg-gray-50 px-2.5 py-1 rounded-full">
              <ChevronRight className="w-3 h-3 text-orange-400" />{b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
