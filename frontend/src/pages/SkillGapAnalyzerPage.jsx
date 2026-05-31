import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Target, TrendingUp, CheckCircle, XCircle, AlertTriangle,
  BookOpen, Video, FileText, ExternalLink, Clock, Zap, ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

const yourSkills = [
  { name: 'Product Strategy', level: 85, status: 'strong' },
  { name: 'User Research', level: 78, status: 'good' },
  { name: 'Roadmap Planning', level: 90, status: 'strong' },
  { name: 'Stakeholder Management', level: 72, status: 'good' },
  { name: 'Data Analytics', level: 45, status: 'weak' },
  { name: 'A/B Testing', level: 38, status: 'weak' },
  { name: 'SQL', level: 25, status: 'critical' },
  { name: 'Figma/Design Tools', level: 60, status: 'moderate' },
];

const skillGaps = [
  {
    skill: 'SQL',
    current: 25,
    target: 75,
    priority: 'High',
    impact: '+12% job matches',
    timeToLearn: '6-8 weeks',
    resources: [
      { type: 'course', title: 'SQL for Data Analysis', platform: 'Coursera', duration: '4 weeks', link: '#' },
      { type: 'practice', title: 'SQL Practice on LeetCode', platform: 'LeetCode', duration: 'Ongoing', link: '#' },
    ]
  },
  {
    skill: 'A/B Testing',
    current: 38,
    target: 80,
    priority: 'High',
    impact: '+8% job matches',
    timeToLearn: '4 weeks',
    resources: [
      { type: 'course', title: 'A/B Testing Masterclass', platform: 'Udemy', duration: '3 weeks', link: '#' },
      { type: 'article', title: 'A/B Testing Best Practices', platform: 'Medium', duration: '2 hours', link: '#' },
    ]
  },
  {
    skill: 'Data Analytics',
    current: 45,
    target: 75,
    priority: 'Medium',
    impact: '+6% job matches',
    timeToLearn: '5 weeks',
    resources: [
      { type: 'course', title: 'Google Data Analytics Certificate', platform: 'Coursera', duration: '6 weeks', link: '#' },
    ]
  },
];

const getStatusColor = (status) => {
  switch (status) {
    case 'strong': return 'bg-green-100 text-green-700 border-green-200';
    case 'good': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'moderate': return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'weak': return 'bg-red-100 text-red-700 border-red-200';
    case 'critical': return 'bg-red-200 text-red-800 border-red-300';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

const getPriorityColor = (priority) => {
  switch (priority) {
    case 'High': return 'bg-red-100 text-red-700';
    case 'Medium': return 'bg-orange-100 text-orange-700';
    case 'Low': return 'bg-blue-100 text-blue-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

export default function SkillGapAnalyzerPage() {
  const { credits, targetRole } = useApp();
  const [selectedGap, setSelectedGap] = useState(null);

  const overallScore = Math.round(
    yourSkills.reduce((sum, skill) => sum + skill.level, 0) / yourSkills.length
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" data-testid="skill-gap-page-title">
              Skill Gap Analyzer
            </h1>
            <p className="text-sm text-gray-500">
              Identify gaps and upskill for {targetRole || 'your target role'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full font-semibold" data-testid="credits-pill">
              {credits} Credits
            </span>
          </div>
        </div>

        {/* Overall Score Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-2">Overall Skill Readiness</p>
              <div className="flex items-end gap-3 mb-2">
                <h2 className="text-4xl font-bold text-gray-900 tabular-nums">{overallScore}%</h2>
                <span className="text-sm text-gray-500 mb-2">out of 100%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-orange-500 to-green-500 rounded-full"
                  style={{ width: `${overallScore}%` }}
                />
              </div>
              <p className="text-xs text-gray-600">
                You're <span className="font-semibold">moderately ready</span> for {targetRole || 'Product Manager'} roles.
                Focus on high-priority gaps to increase match scores.
              </p>
            </div>
            <div className="hidden md:block w-32 h-32 ml-6">
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#F97316"
                  strokeWidth="10"
                  strokeDasharray={`${(overallScore / 100) * 283} 283`}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Your Skills */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Your Skills</h3>
              <div className="space-y-3">
                {yourSkills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-gray-700">{skill.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${getStatusColor(skill.status)}`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          skill.status === 'strong' || skill.status === 'good' ? 'bg-green-500' :
                          skill.status === 'moderate' ? 'bg-orange-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skill Gaps */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">Priority Skill Gaps</h3>
                <span className="text-xs bg-red-100 text-red-700 px-2.5 py-1 rounded-full font-semibold">
                  {skillGaps.length} gaps found
                </span>
              </div>
              <div className="space-y-4">
                {skillGaps.map((gap, i) => (
                  <div
                    key={i}
                    className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-150"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-gray-900">{gap.skill}</h4>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${getPriorityColor(gap.priority)}`}>
                            {gap.priority} Priority
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {gap.impact}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {gap.timeToLearn}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1.5 text-xs text-gray-600">
                        <span>Current: {gap.current}%</span>
                        <span>Target: {gap.target}%</span>
                      </div>
                      <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden relative">
                        <div
                          className="h-full bg-red-400 rounded-full"
                          style={{ width: `${gap.current}%` }}
                        />
                        <div
                          className="absolute top-0 h-full border-r-2 border-green-500"
                          style={{ left: `${gap.target}%` }}
                        />
                      </div>
                    </div>

                    {/* Resources */}
                    <div>
                      <p className="text-xs font-semibold text-gray-700 mb-2">Recommended Resources:</p>
                      <div className="space-y-2">
                        {gap.resources.map((resource, j) => {
                          const Icon = resource.type === 'course' ? BookOpen :
                                      resource.type === 'practice' ? Zap : FileText;
                          return (
                            <div
                              key={j}
                              className="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
                            >
                              <div className="flex items-center gap-2 flex-1">
                                <Icon className="w-4 h-4 text-orange-500 flex-shrink-0" />
                                <div className="flex-1">
                                  <p className="text-xs font-medium text-gray-900">{resource.title}</p>
                                  <p className="text-[10px] text-gray-500">
                                    {resource.platform} · {resource.duration}
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => toast.info('Opening resource...')}
                                className="text-orange-600 hover:text-orange-700 p-1"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <button
                      onClick={() => toast.info('Starting learning path...')}
                      className="w-full mt-3 bg-orange-500 text-white py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition-colors duration-150"
                    >
                      Start Learning Path →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Card */}
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">Want a personalized learning roadmap?</h3>
              <p className="text-sm text-gray-700 mb-3">
                Our AI Career Coach can create a step-by-step plan tailored to your goals and timeline.
              </p>
              <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 transition-colors duration-150">
                Talk to AI Coach <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
