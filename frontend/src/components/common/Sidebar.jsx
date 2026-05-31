import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home, Briefcase, TrendingUp, MessageSquare,
  Bookmark, Bell, User, Settings, Zap, Crown, ChevronRight,
  Sparkles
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
      { label: 'AI Career Coach', icon: MessageSquare, path: '/ai-coach', badge: 'Free' },
    ]
  },
  {
    label: 'TRACKING',
    items: [
      { label: 'Saved Jobs', icon: Bookmark, path: '/saved-jobs' },
      { label: 'Job Alerts', icon: Bell, path: '/job-alerts' },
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
  const { user, credits, isLoggedIn } = useApp();
  const navigate = useNavigate();

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 flex flex-col z-30 transition-[width] duration-200 ${
        collapsed ? 'w-16' : 'w-56'
      }`}
    >
      {/* Logo */}
      <div className={`flex items-center gap-2 p-4 border-b border-gray-100 ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-gray-900 text-base">CareerVibe</span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navSections.map(section => (
          <div key={section.label} className="mb-2">
            {!collapsed && (
              <p className="px-4 py-1 text-[10px] font-semibold tracking-widest text-gray-400 uppercase">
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
                      ? 'bg-orange-50 text-orange-600 border-l-4 border-orange-500 rounded-l-none'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  } ${collapsed ? 'justify-center' : ''}`
                }
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {!collapsed && (
                  <span className="flex-1 truncate">{item.label}</span>
                )}
                {!collapsed && item.badge && (
                  <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Upgrade Card */}
      {!collapsed && (
        <div className="m-3 p-3 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-xl">
          <div className="flex items-center gap-2 mb-1.5">
            <Crown className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-bold text-gray-900">Upgrade to Premium</span>
          </div>
          <ul className="space-y-1 mb-2">
            {['Unlimited job applications', 'AI resume optimization', '3000 credits/month', 'Priority support'].map(b => (
              <li key={b} className="text-[10px] text-gray-600 flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-orange-400" />{b}
              </li>
            ))}
          </ul>
          <button
            onClick={() => toast.info('Premium plans coming soon!')}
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
