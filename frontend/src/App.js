import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/common/Sidebar';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import WelcomePage from './pages/WelcomePage';
import DashboardPage from './pages/DashboardPage';
import AIJobMatchPage from './pages/AIJobMatchPage';
import CareerGrowthSetupPage from './pages/CareerGrowthSetupPage';
import CareerGrowthOnboardingPage from './pages/CareerGrowthOnboardingPage';
import CareerPathPage from './pages/CareerPathPage';
import FindJobsPage from './pages/FindJobsPage';
import AICareerCoachPage from './pages/AICareerCoachPage';
import SavedJobsPage from './pages/SavedJobsPage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import JobAlertsPage from './pages/JobAlertsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import InterviewPrepPage from './pages/InterviewPrepPage';
import SalaryInsightsPage from './pages/SalaryInsightsPage';
import SkillGapAnalyzerPage from './pages/SkillGapAnalyzerPage';
import PricingPage from './pages/PricingPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

import './App.css';

// Public routes - no sidebar
const PUBLIC_ROUTES = ['/', '/login', '/signup'];

const AppShell = ({ children }) => {
  const location = useLocation();
  const isPublic = PUBLIC_ROUTES.includes(location.pathname);
  const [collapsed, setCollapsed] = useState(false);

  if (isPublic) return <>{children}</>;

  return (
    <div className="flex h-screen bg-[#F8F9FA]">
      <Sidebar collapsed={collapsed} />
      <div className={`flex-1 flex flex-col overflow-hidden transition-[margin] duration-200 ${collapsed ? 'ml-16' : 'ml-56'}`}>
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

// Route guard
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn, loading, resumeUploaded, onboardingComplete } = useApp();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-orange-500 border-t-transparent animate-spin" />
          <p className="text-gray-500 text-sm">Loading CareerVibe...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

const AppRoutes = () => {
  const { isLoggedIn, loading, resumeUploaded, onboardingComplete } = useApp();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-4 border-orange-500 border-t-transparent animate-spin" />
          <p className="text-gray-500 text-sm">Loading CareerVibe...</p>
        </div>
      </div>
    );
  }

  return (
    <AppShell>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={
          isLoggedIn ? (
            resumeUploaded ? <Navigate to="/dashboard" replace /> : <Navigate to="/welcome" replace />
          ) : <LoginPage />
        } />
        <Route path="/signup" element={
          isLoggedIn ? (
            resumeUploaded ? <Navigate to="/dashboard" replace /> : <Navigate to="/welcome" replace />
          ) : <SignupPage />
        } />

        {/* Protected */}
        <Route path="/welcome" element={
          <ProtectedRoute>
            {resumeUploaded ? <Navigate to="/dashboard" replace /> : <WelcomePage />}
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/jobs" element={
          <ProtectedRoute><AIJobMatchPage /></ProtectedRoute>
        } />
        <Route path="/career-growth/setup" element={
          <ProtectedRoute><CareerGrowthSetupPage /></ProtectedRoute>
        } />
        <Route path="/career-growth/onboarding" element={
          <ProtectedRoute><CareerGrowthOnboardingPage /></ProtectedRoute>
        } />
        <Route path="/career-path" element={
          <ProtectedRoute><CareerPathPage /></ProtectedRoute>
        } />
        <Route path="/find-jobs" element={
          <ProtectedRoute><FindJobsPage /></ProtectedRoute>
        } />
        <Route path="/ai-coach" element={
          <ProtectedRoute><AICareerCoachPage /></ProtectedRoute>
        } />
        <Route path="/saved-jobs" element={
          <ProtectedRoute><SavedJobsPage /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><ProfilePage /></ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute><SettingsPage /></ProtectedRoute>
        } />
        <Route path="/job-alerts" element={
          <ProtectedRoute><JobAlertsPage /></ProtectedRoute>
        } />
        <Route path="/applications" element={
          <ProtectedRoute><ApplicationsPage /></ProtectedRoute>
        } />
        <Route path="/interview-prep" element={
          <ProtectedRoute><InterviewPrepPage /></ProtectedRoute>
        } />
        <Route path="/salary-insights" element={
          <ProtectedRoute><SalaryInsightsPage /></ProtectedRoute>
        } />
        <Route path="/skill-gap-analyzer" element={
          <ProtectedRoute><SkillGapAnalyzerPage /></ProtectedRoute>
        } />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Toaster position="top-right" richColors />
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
