import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  DollarSign, TrendingUp, MapPin, Briefcase, Users,
  Building, BarChart3, Info, ChevronDown, Search
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const salaryData = [
  { experience: '0-2 yrs', min: 400000, avg: 600000, max: 900000 },
  { experience: '2-5 yrs', min: 800000, avg: 1200000, max: 1800000 },
  { experience: '5-8 yrs', min: 1500000, avg: 2200000, max: 3200000 },
  { experience: '8+ yrs', min: 2500000, avg: 3500000, max: 5000000 },
];

const cityComparison = [
  { city: 'Bangalore', avgSalary: 2200000, color: '#F97316' },
  { city: 'Gurgaon', avgSalary: 2400000, color: '#7C3AED' },
  { city: 'Mumbai', avgSalary: 2100000, color: '#16A34A' },
  { city: 'Pune', avgSalary: 1800000, color: '#3B82F6' },
  { city: 'Hyderabad', avgSalary: 1900000, color: '#F59E0B' },
];

const topPayingCompanies = [
  { name: 'Google', role: 'Product Manager', salary: '₹40L–₹65L', logo: 'G' },
  { name: 'Microsoft', role: 'Product Manager', salary: '₹38L–₹60L', logo: 'M' },
  { name: 'Amazon', role: 'Product Manager', salary: '₹35L–₹55L', logo: 'A' },
  { name: 'Flipkart', role: 'Product Manager', salary: '₹30L–₹50L', logo: 'F' },
  { name: 'Swiggy', role: 'Product Manager', salary: '₹28L–₹45L', logo: 'S' },
];

const formatCurrency = (value) => {
  if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
  if (value >= 100000) return `₹${(value / 100000).toFixed(0)}L`;
  return `₹${(value / 1000).toFixed(0)}K`;
};

export default function SalaryInsightsPage() {
  const { credits } = useApp();
  const [selectedRole, setSelectedRole] = useState('Product Manager');
  const [selectedLocation, setSelectedLocation] = useState('Bangalore');

  const yourSalary = 2200000;
  const marketAvg = 2500000;
  const percentile = 65;

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" data-testid="salary-insights-page-title">
              Salary Insights
            </h1>
            <p className="text-sm text-gray-500">Compare market salaries and plan your next move</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full font-semibold" data-testid="credits-pill">
              {credits} Credits
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
          <div className="grid md:grid-cols-3 gap-3">
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent appearance-none bg-white"
              >
                <option>Product Manager</option>
                <option>Software Engineer</option>
                <option>Data Analyst</option>
                <option>UX Designer</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent appearance-none bg-white"
              >
                <option>Bangalore</option>
                <option>Gurgaon</option>
                <option>Mumbai</option>
                <option>Pune</option>
                <option>Hyderabad</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <button className="flex items-center justify-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors duration-150">
              <Search className="w-4 h-4" />
              Get Insights
            </button>
          </div>
        </div>

        {/* Your Salary Card */}
        <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl p-6 mb-6 text-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-orange-100 text-sm mb-1">Your Current Salary</p>
              <h2 className="text-4xl font-bold mb-2">{formatCurrency(yourSalary)} PA</h2>
              <p className="text-orange-100 text-sm">As {selectedRole} in {selectedLocation}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-center">
              <p className="text-xs text-orange-100 mb-1">Your Percentile</p>
              <p className="text-2xl font-bold">{percentile}th</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
            <div>
              <p className="text-orange-100 text-xs mb-1">Market Average</p>
              <p className="text-xl font-bold">{formatCurrency(marketAvg)}</p>
              <p className="text-xs text-orange-100 mt-1">
                {yourSalary < marketAvg ? `You're ${Math.round(((marketAvg - yourSalary) / yourSalary) * 100)}% below market` : 'Above market average!'}
              </p>
            </div>
            <div>
              <p className="text-orange-100 text-xs mb-1">Potential Increase</p>
              <p className="text-xl font-bold">+{formatCurrency(marketAvg - yourSalary)}</p>
              <p className="text-xs text-orange-100 mt-1">By switching companies</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Salary by Experience */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Salary by Experience</h3>
              <Info className="w-4 h-4 text-gray-400" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={salaryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="experience" tick={{ fontSize: 12 }} stroke="#6B7280" />
                <YAxis
                  tickFormatter={formatCurrency}
                  tick={{ fontSize: 12 }}
                  stroke="#6B7280"
                />
                <Tooltip
                  formatter={(value) => formatCurrency(value)}
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E5E7EB' }}
                />
                <Bar dataKey="min" fill="#FED7AA" radius={[4, 4, 0, 0]} />
                <Bar dataKey="avg" fill="#F97316" radius={[4, 4, 0, 0]} />
                <Bar dataKey="max" fill="#9A3412" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center justify-center gap-4 mt-3 text-xs">
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-[#FED7AA]" />
                Min
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-[#F97316]" />
                Avg
              </span>
              <span className="flex items-center gap-1">
                <div className="w-3 h-3 rounded bg-[#9A3412]" />
                Max
              </span>
            </div>
          </div>

          {/* City Comparison */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">Salary by City</h3>
              <Info className="w-4 h-4 text-gray-400" />
            </div>
            <div className="space-y-3">
              {cityComparison.map((item, i) => {
                const maxSalary = Math.max(...cityComparison.map(c => c.avgSalary));
                const widthPercent = (item.avgSalary / maxSalary) * 100;
                return (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-gray-700 font-medium">{item.city}</span>
                      <span className="text-sm font-bold text-gray-900">{formatCurrency(item.avgSalary)}</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${widthPercent}%`, backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Paying Companies */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-4">Top Paying Companies for {selectedRole}</h3>
          <div className="space-y-3">
            {topPayingCompanies.map((company, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {company.logo}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{company.name}</h4>
                    <p className="text-xs text-gray-500">{company.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-orange-600">{company.salary}</p>
                  <p className="text-xs text-gray-500">Per Annum</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
