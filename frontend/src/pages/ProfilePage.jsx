import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { toast } from 'sonner';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

export default function ProfilePage() {
  const { user, token, profile } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    full_name: user?.full_name || '',
    phone: profile?.phone || '',
    location: profile?.location || '',
    target_role: user?.target_role || '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/api/profile`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Profile updated!');
      setEditing(false);
    } catch (e) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const skills = profile?.skills || user?.profile?.skills || [];
  const experience = profile?.experience || user?.profile?.experience || [];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="My Profile" subtitle="Manage your career profile" />
      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Profile Header */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center">
                <span className="text-white text-2xl font-bold">
                  {(user?.full_name || 'U')[0].toUpperCase()}
                </span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">{user?.full_name || 'User'}</h2>
                <p className="text-sm text-gray-500">{profile?.current_role || 'Professional'}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-xs text-gray-500">{user?.email}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => editing ? handleSave() : setEditing(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors duration-150 ${
                editing
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {editing ? <><Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}</> : 'Edit Profile'}
            </button>
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Basic Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', key: 'full_name', icon: User },
              { label: 'Phone', key: 'phone', icon: Phone },
              { label: 'Location', key: 'location', icon: MapPin },
              { label: 'Target Role', key: 'target_role', icon: Briefcase },
            ].map(field => (
              <div key={field.key}>
                <label className="text-xs font-medium text-gray-500 mb-1 block">{field.label}</label>
                {editing ? (
                  <div className="relative">
                    <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                    <input
                      value={form[field.key] || ''}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 py-2.5">
                    <field.icon className="w-3.5 h-3.5 text-gray-400" />
                    <span className="text-sm text-gray-700">{form[field.key] || <span className="text-gray-400">Not set</span>}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">
            <h3 className="font-semibold text-gray-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map(skill => (
                <span key={skill} className="text-sm bg-orange-50 text-orange-700 border border-orange-200 px-3 py-1 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Work Experience</h3>
            <div className="space-y-4">
              {experience.slice(0, 3).map((exp, i) => (
                <div key={i} className="flex gap-3 pb-4 border-b border-gray-100 last:border-0">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-4 h-4 text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{exp.role}</p>
                    <p className="text-xs text-gray-600">{exp.company} · {exp.start_date} - {exp.end_date}</p>
                    {exp.description && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{exp.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
