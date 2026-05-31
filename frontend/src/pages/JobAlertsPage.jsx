import React from 'react';
import { Bell, Plus } from 'lucide-react';
import { Header } from '../components/common/Header';
import { toast } from 'sonner';

export default function JobAlertsPage() {
  const ALERTS = [
    { title: 'Senior Product Manager', location: 'Bangalore, Remote', frequency: 'Weekly', active: true },
    { title: 'Product Manager - Growth', location: 'Mumbai, Hyderabad', frequency: 'Daily', active: true },
    { title: 'Data Analyst', location: 'Remote', frequency: 'Weekly', active: false },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="Job Alerts" subtitle="Get notified about new matching jobs" />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-bold text-gray-900">Your Job Alerts</h1>
          <button
            onClick={() => toast.info('Create alert coming soon!')}
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-orange-600 transition-colors duration-150"
          >
            <Plus className="w-4 h-4" /> Create Alert
          </button>
        </div>

        <div className="space-y-3">
          {ALERTS.map((alert, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center">
                  <Bell className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{alert.title}</p>
                  <p className="text-xs text-gray-500">{alert.location} · {alert.frequency}</p>
                </div>
              </div>
              <button
                onClick={() => toast.success('Alert updated')}
                className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${
                  alert.active ? 'bg-orange-500' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-200 ${
                    alert.active ? 'right-0.5' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
