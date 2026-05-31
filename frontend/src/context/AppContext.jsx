import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const AppContext = createContext(null);

const API = process.env.REACT_APP_BACKEND_URL;

export const AppProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('cv_token'));
  const [credits, setCredits] = useState(1000);
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [targetRole, setTargetRole] = useState('');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  // Pending resume upload (from landing page before signup)
  const [pendingResume, setPendingResume] = useState(null);
  
  // Dark/Light Mode
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('cv_theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('cv_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const apiCall = useCallback(async (method, url, data = null, config = {}) => {
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const response = await axios({
      method,
      url: `${API}${url}`,
      data,
      headers: { ...headers, ...config.headers },
      ...config
    });
    return response.data;
  }, [token]);

  const fetchMe = useCallback(async (authToken) => {
    try {
      const tk = authToken || token;
      if (!tk) return;
      const headers = { Authorization: `Bearer ${tk}` };
      const data = await axios.get(`${API}/api/auth/me`, { headers }).then(r => r.data);
      setUser(data);
      setCredits(data.credits || 1000);
      setResumeUploaded(data.resume_uploaded || false);
      setOnboardingComplete(data.onboarding_complete || false);
      setTargetRole(data.target_role || '');
      setProfile(data.profile || null);
      setIsLoggedIn(true);
    } catch (e) {
      // Token invalid
      localStorage.removeItem('cv_token');
      setToken(null);
      setIsLoggedIn(false);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchMe(token);
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    const data = await apiCall('post', '/api/auth/login', { email, password });
    const newToken = data.access_token;
    localStorage.setItem('cv_token', newToken);
    setToken(newToken);
    setUser(data.user);
    setCredits(data.user.credits || 1000);
    setResumeUploaded(data.user.resume_uploaded || false);
    setOnboardingComplete(data.user.onboarding_complete || false);
    setTargetRole(data.user.target_role || '');
    setIsLoggedIn(true);
    return data.user;
  };

  const signup = async (fullName, email, password) => {
    const data = await apiCall('post', '/api/auth/signup', {
      full_name: fullName, email, password
    });
    const newToken = data.access_token;
    localStorage.setItem('cv_token', newToken);
    setToken(newToken);
    setUser(data.user);
    setCredits(data.user.credits || 1000);
    setResumeUploaded(data.user.resume_uploaded || false);
    setOnboardingComplete(data.user.onboarding_complete || false);
    setIsLoggedIn(true);
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('cv_token');
    setToken(null);
    setIsLoggedIn(false);
    setUser(null);
    setCredits(1000);
    setResumeUploaded(false);
    setOnboardingComplete(false);
    setProfile(null);
  };

  const uploadResume = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const data = await axios.post(`${API}/api/resume/upload`, formData, {
      headers: { ...headers, 'Content-Type': 'multipart/form-data' }
    }).then(r => r.data);
    
    setResumeUploaded(true);
    setProfile(data.parsed_data);
    
    // Update user state
    setUser(prev => prev ? { ...prev, resume_uploaded: true } : prev);
    
    return data;
  };

  const spendCredits = async (amount, reason) => {
    try {
      const data = await apiCall('post', '/api/credits/spend', { amount, reason });
      setCredits(data.new_balance);
      setUser(prev => prev ? { ...prev, credits: data.new_balance } : prev);
      toast.success(`${amount} credits used`, { description: `${credits - amount} credits remaining` });
      return data;
    } catch (e) {
      toast.error('Insufficient credits');
      throw e;
    }
  };

  const completeOnboarding = async (goals, currentSituation, targetRoleVal) => {
    const formData = new FormData();
    formData.append('goals', goals || '');
    formData.append('current_situation', currentSituation || '');
    formData.append('target_role', targetRoleVal || '');
    await apiCall('post', '/api/onboarding/complete', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setOnboardingComplete(true);
    if (targetRoleVal) setTargetRole(targetRoleVal);
  };

  const updateTargetRole = async (role) => {
    const formData = new FormData();
    formData.append('target_role', role);
    await apiCall('put', '/api/career-path/target-role', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    setTargetRole(role);
    setUser(prev => prev ? { ...prev, target_role: role } : prev);
  };

  const refreshCredits = async () => {
    try {
      const data = await apiCall('get', '/api/credits');
      setCredits(data.credits);
      return data;
    } catch (e) {}
  };

  return (
    <AppContext.Provider value={{
      isLoggedIn, user, token, credits, setCredits,
      resumeUploaded, onboardingComplete, savedJobs, appliedJobs,
      targetRole, setTargetRole, profile, setProfile,
      loading, pendingResume, setPendingResume,
      theme, toggleTheme,
      login, signup, logout, uploadResume,
      spendCredits, completeOnboarding, updateTargetRole,
      refreshCredits, fetchMe, apiCall,
      setResumeUploaded, setOnboardingComplete, setUser,
      setSavedJobs, setAppliedJobs
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export default AppContext;
