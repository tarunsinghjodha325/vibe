import React from 'react';
import { Bell, ChevronDown, Zap, Search, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../ui/dropdown-menu';

export const Header = ({ showSearch = false, title, subtitle }) => {
  const { user, credits, logout } = useApp();
  const navigate = useNavigate();
  const firstName = user?.full_name?.split(' ')[0] || 'Alex';

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-6 gap-4 sticky top-0 z-20">
      {/* Title or Search */}
      <div className="flex-1">
        {showSearch ? (
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search for jobs, roles or companies..."
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        ) : title ? (
          <div>
            <h1 className="text-base font-semibold text-gray-900">{title}</h1>
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          </div>
        ) : null}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Credits */}
        <button
          onClick={() => navigate('/find-jobs')}
          className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full hover:bg-amber-100 transition-colors duration-150"
          data-testid="credits-pill"
        >
          <Zap className="w-3.5 h-3.5 text-amber-500" />
          <span className="text-xs font-semibold text-amber-700">{credits?.toLocaleString()}</span>
          <span className="text-[10px] text-amber-600 hidden sm:block">Credits</span>
        </button>

        {/* Bell */}
        <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150">
          <Bell className="w-4 h-4 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 hover:bg-gray-50 rounded-lg px-2 py-1.5 transition-colors duration-150">
              <div className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">
                  {firstName?.[0]?.toUpperCase() || 'A'}
                </span>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-gray-900 leading-none">{firstName}</p>
                <p className="text-[10px] text-gray-500">{user?.is_premium ? 'Premium' : 'Job Seeker'}</p>
              </div>
              <ChevronDown className="w-3 h-3 text-gray-400" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={() => navigate('/profile')}>
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => navigate('/settings')}>
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => { logout(); navigate('/'); }}
              className="text-red-600"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Header;
