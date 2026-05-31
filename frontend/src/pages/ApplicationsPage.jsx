import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Briefcase, Calendar, MapPin, Building, DollarSign,
  CheckCircle, Clock, XCircle, AlertCircle, Filter,
  Search, ChevronRight, ExternalLink, MessageSquare,
  Eye, Trash2, MoreVertical
} from 'lucide-react';
import { toast } from 'sonner';

const statusConfig = {
  applied: { label: 'Applied', icon: CheckCircle, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  screening: { label: 'Screening', icon: Clock, color: 'bg-orange-50 text-orange-700 border-orange-200' },
  interview: { label: 'Interview', icon: Calendar, color: 'bg-purple-50 text-purple-700 border-purple-200' },
  offer: { label: 'Offer', icon: CheckCircle, color: 'bg-green-50 text-green-700 border-green-200' },
  rejected: { label: 'Rejected', icon: XCircle, color: 'bg-red-50 text-red-700 border-red-200' },
};

const mockApplications = [
  {
    id: 1, company: 'Stripe', position: 'Senior Product Manager', location: 'Bangalore',
    salary: '₹25L–₹45L', appliedDate: '2024-01-15', status: 'interview',
    lastUpdate: 'Interview scheduled for Jan 22', nextStep: 'Technical Round', daysAgo: 3
  },
  {
    id: 2, company: 'Google', position: 'Product Marketing Manager', location: 'Gurgaon',
    salary: '₹30L–₹50L', appliedDate: '2024-01-12', status: 'screening',
    lastUpdate: 'Resume under review', nextStep: 'Awaiting response', daysAgo: 6
  },
  {
    id: 3, company: 'Amazon', position: 'Senior Data Analyst', location: 'Hyderabad',
    salary: '₹20L–₹35L', appliedDate: '2024-01-08', status: 'applied',
    lastUpdate: 'Application submitted', nextStep: 'Initial screening', daysAgo: 10
  },
  {
    id: 4, company: 'Flipkart', position: 'Product Manager', location: 'Bangalore',
    salary: '₹22L–₹38L', appliedDate: '2023-12-28', status: 'rejected',
    lastUpdate: 'Position filled', nextStep: '', daysAgo: 20
  },
];

export default function ApplicationsPage() {
  const { credits } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [applications] = useState(mockApplications);

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = [
    { label: 'Total Applications', value: applications.length, icon: Briefcase, color: 'text-blue-600' },
    { label: 'In Progress', value: applications.filter(a => ['applied', 'screening', 'interview'].includes(a.status)).length, icon: Clock, color: 'text-orange-600' },
    { label: 'Interviews', value: applications.filter(a => a.status === 'interview').length, icon: Calendar, color: 'text-purple-600' },
    { label: 'Response Rate', value: '75%', icon: CheckCircle, color: 'text-green-600' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" data-testid="applications-page-title">My Applications</h1>
            <p className="text-sm text-gray-500">Track and manage all your job applications</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full font-semibold" data-testid="credits-pill">
              {credits} Credits
            </span>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <span className="text-2xl font-bold text-gray-900 tabular-nums">{stat.value}</span>
              </div>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search & Filters */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search companies or positions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                data-testid="search-applications-input"
              />
            </div>
            <div className="flex gap-2">
              {['all', 'applied', 'screening', 'interview', 'offer', 'rejected'].map(status => {
                const config = statusConfig[status] || { label: 'All', color: 'bg-gray-100 text-gray-700' };
                return (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-150 ${
                      filterStatus === status
                        ? 'bg-orange-500 text-white'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                    data-testid={`filter-${status}`}
                  >
                    {status === 'all' ? 'All' : config.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
              <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 mb-2">No applications found</p>
              <p className="text-xs text-gray-400">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredApplications.map((app) => {
              const StatusIcon = statusConfig[app.status].icon;
              return (
                <div
                  key={app.id}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-150"
                  data-testid={`application-card-${app.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      {/* Company Logo */}
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {app.company[0]}
                      </div>

                      {/* Job Details */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 mb-1">{app.position}</h3>
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <Building className="w-3 h-3" />
                                {app.company}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                {app.location}
                              </span>
                              <span className="flex items-center gap-1 font-semibold text-orange-600">
                                <DollarSign className="w-3 h-3" />
                                {app.salary}
                              </span>
                            </div>
                          </div>
                          <span className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-medium ${statusConfig[app.status].color}`}>
                            <StatusIcon className="w-3 h-3" />
                            {statusConfig[app.status].label}
                          </span>
                        </div>

                        {/* Status Update */}
                        <div className="bg-gray-50 rounded-lg p-3 mb-3">
                          <div className="flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                            <div className="flex-1">
                              <p className="text-xs text-gray-700 font-medium">{app.lastUpdate}</p>
                              {app.nextStep && (
                                <p className="text-xs text-gray-500 mt-1">Next: {app.nextStep}</p>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Meta & Actions */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              Applied {app.daysAgo} days ago
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900 font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors duration-150"
                              onClick={() => toast.info('View application details')}
                            >
                              <Eye className="w-3 h-3" />
                              View
                            </button>
                            <button
                              className="flex items-center gap-1 text-xs text-gray-600 hover:text-gray-900 font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors duration-150"
                              onClick={() => toast.info('Message recruiter')}
                            >
                              <MessageSquare className="w-3 h-3" />
                              Message
                            </button>
                            <button
                              className="text-gray-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors duration-150"
                              onClick={() => toast.success('Application removed')}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
