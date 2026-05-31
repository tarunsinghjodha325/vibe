import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home, Briefcase, TrendingUp, MessageSquare,
  Bookmark, Bell, User, Settings, Zap, Crown, ChevronRight,
  Sparkles, FileText, Users, DollarSign, Target, ChevronLeft, Moon, Sun
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { toast } from 'sonner';

const navSections = [
  {
    label: 'MAIN',
    items: [
      { label: 'Home', icon: Home, path: '/dashboard' },
      { label: 'AI Job Match', icon: Briefcase, path: '/jobs' },
      { label: 'Career Path', icon: TrendingUp, path: '/career-path' },
      { label: 'AI Career Coach', icon: MessageSquare, path: '/ai-coach', badge: 'New' },
    ]
  },
  {
    label: 'TRACKING',
    items: [
      { label: 'Applications', icon: FileText, path: '/applications' },
      { label: 'Saved Jobs', icon: Bookmark, path: '/saved-jobs' },
      { label: 'Job Alerts', icon: Bell, path: '/job-alerts' },
    ]
  },
  {
    label: 'TOOLS',
    items: [
      { label: 'Interview Prep', icon: Users, path: '/interview-prep' },
      { label: 'Salary Insights', icon: DollarSign, path: '/salary-insights' },
      { label: 'Skill Gap Analyzer', icon: Target, path: '/skill-gap-analyzer' },
    ]
  },
  {
    label: 'ACCOUNT',
    items: [
      { label: 'Profile', icon: User, path: '/profile' },
      { label: 'Settings', icon: Settings, path: '/settings' },
    ]
  }
];

export const Sidebar = ({ collapsed = false }) => {
  const { user, credits, isLoggedIn, theme, toggleTheme } = useApp();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = React.useState(collapsed);

  const careerScore = 72; // Mock score - can be moved to context later

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col z-30 transition-[width] duration-200 ${
        isCollapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Logo & Toggle */}
      <div className={`flex items-center gap-2 p-4 border-b border-gray-100 dark:border-gray-700 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-gray-900 dark:text-white text-base">CareerVibe</span>
          )}
        </div>
        {!isCollapsed && (
          <button
            onClick={toggleSidebar}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-150"
            data-testid="sidebar-toggle-btn"
          >
            <ChevronLeft className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </button>
        )}
        {isCollapsed && (
          <button
            onClick={toggleSidebar}
            className="absolute -right-3 top-5 w-6 h-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"
            data-testid="sidebar-expand-btn"
          >
            <ChevronRight className="w-3 h-3 text-gray-500 dark:text-gray-400" />
          </button>
        )}
      </div>

      {/* Career Score */}
      {!isCollapsed && user && (
        <div className="mx-3 my-3 p-3 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-200 dark:border-purple-800 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-purple-900 dark:text-purple-100\">Career Score</span>
            <span className="text-xl font-bold text-purple-700 dark:text-purple-300 tabular-nums\">{careerScore}</span>
          </div>
          <div className="h-2 bg-purple-100 dark:bg-purple-900/40 rounded-full overflow-hidden mb-1">
            <div className="h-full bg-purple-600 rounded-full" style={{ width: `${careerScore}%` }} />
          </div>
          <p className="text-[9px] text-purple-700 dark:text-purple-300\">Good progress! Keep going.</p>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navSections.map(section => (
          <div key={section.label} className="mb-2">
            {!isCollapsed && (
              <p className="px-4 py-1 text-[10px] font-semibold tracking-widest text-gray-400 dark:text-gray-500 uppercase">
                {section.label}
              </p>
            )}
            {section.items.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                data-testid={`sidebar-nav-${item.label.toLowerCase().replace(/ /g, '-')}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 mx-2 my-0.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border-l-4 border-orange-500 rounded-l-none'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                  } ${isCollapsed ? 'justify-center' : ''}`
                }
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {!isCollapsed && (
                  <span className="flex-1 truncate">{item.label}</span>
                )}
                {!isCollapsed && item.badge && (
                  <span className="text-[9px] bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 px-1.5 py-0.5 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Theme Toggle */}
      {!isCollapsed && (
        <div className="mx-3 mb-3">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-150"
            data-testid="theme-toggle-btn"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-4 h-4" />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4" />
                <span>Light Mode</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* User Profile Badge */}
      {!isCollapsed && user && (
        <div className="mx-3 mb-3 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl\">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user.full_name?.[0] || 'U'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-900 dark:text-white truncate\">{user.full_name || 'User'}</p>
              <div className="flex items-center gap-1">
                <Crown className="w-3 h-3 text-amber-500" />
                <span className="text-[10px] text-amber-700 dark:text-amber-400 font-medium\">Premium</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Card */}
      {!isCollapsed && (
        <div className="m-3 p-3 bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 border border-orange-200 dark:border-orange-800 rounded-xl\">
          <div className="flex items-center gap-2 mb-1.5">
            <Crown className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-gray-900 dark:text-white\">Upgrade to Premium</span>
          </div>
          <ul className="space-y-1 mb-2">
            {['Unlimited job applications', 'AI resume optimization', '3000 credits/month', 'Priority support'].map(b => (
              <li key={b} className="text-[10px] text-gray-600 dark:text-gray-300 flex items-center gap-1\">
                <span className="w-1 h-1 rounded-full bg-orange-400" />{b}
              </li>
            ))}
          </ul>
          <button
            onClick={() => navigate('/pricing')}
            className="w-full text-[11px] font-semibold bg-orange-500 text-white py-1.5 rounded-lg hover:bg-orange-600 transition-colors duration-150"
          >
            Upgrade Now →
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
