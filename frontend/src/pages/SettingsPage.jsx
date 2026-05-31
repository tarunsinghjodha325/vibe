import React from 'react';
import { Bell } from 'lucide-react';
import { Header } from '../components/common/Header';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="Settings" subtitle="Manage your account preferences" />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Account Settings</h3>
          <div className="space-y-4">
            {[
              { label: 'Email Notifications', desc: 'Receive job alerts and updates', enabled: true },
              { label: 'Weekly Career Tips', desc: 'Get personalized career tips every week', enabled: true },
              { label: 'Profile Visibility', desc: 'Allow recruiters to find your profile', enabled: true },
              { label: 'Marketing Emails', desc: 'Receive promotional offers and news', enabled: false },
            ].map(setting => (
              <div key={setting.label} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{setting.label}</p>
                  <p className="text-xs text-gray-500">{setting.desc}</p>
                </div>
                <button
                  className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${
                    setting.enabled ? 'bg-orange-500' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200 ${
                      setting.enabled ? 'right-0.5' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
