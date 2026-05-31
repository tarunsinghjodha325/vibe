import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MessageSquare, BookOpen, Video, Mic, CheckCircle,
  Clock, TrendingUp, Sparkles, Play, Lock, ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

const prepCategories = [
  {
    id: 'behavioral',
    title: 'Behavioral Questions',
    icon: MessageSquare,
    color: 'bg-blue-50 text-blue-600',
    questions: 12,
    completed: 5,
    description: 'STAR method practice for common behavioral questions'
  },
  {
    id: 'technical',
    title: 'Technical Interview',
    icon: BookOpen,
    color: 'bg-purple-50 text-purple-600',
    questions: 20,
    completed: 8,
    description: 'Role-specific technical questions and coding challenges'
  },
  {
    id: 'mock',
    title: 'Mock Interviews',
    icon: Video,
    color: 'bg-orange-50 text-orange-600',
    questions: 5,
    completed: 1,
    description: 'AI-powered mock interview sessions with feedback'
  },
  {
    id: 'communication',
    title: 'Communication Skills',
    icon: Mic,
    color: 'bg-green-50 text-green-600',
    questions: 8,
    completed: 3,
    description: 'Improve clarity, confidence, and articulation'
  },
];

const commonQuestions = [
  { q: 'Tell me about yourself', difficulty: 'Easy', category: 'Behavioral', credits: 10 },
  { q: 'Why do you want to work here?', difficulty: 'Easy', category: 'Behavioral', credits: 10 },
  { q: 'Describe a challenging project you worked on', difficulty: 'Medium', category: 'Behavioral', credits: 15 },
  { q: 'How do you handle conflict in a team?', difficulty: 'Medium', category: 'Behavioral', credits: 15 },
  { q: 'Design a scalable system for X', difficulty: 'Hard', category: 'Technical', credits: 30, locked: true },
];

export default function InterviewPrepPage() {
  const { credits, spendCredits } = useApp();
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleStartPractice = async (credits_needed) => {
    try {
      toast.info('Interview prep practice coming soon!');
    } catch (e) {
      // Handle error
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900" data-testid="interview-prep-page-title">
              Interview Preparation
            </h1>
            <p className="text-sm text-gray-500">Practice and ace your interviews with AI guidance</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1.5 rounded-full font-semibold" data-testid="credits-pill">
              {credits} Credits
            </span>
          </div>
        </div>

        {/* Progress Overview */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Your Progress</h2>
            <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-semibold">
              17 / 45 Completed
            </span>
          </div>
          <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-green-500 rounded-full" style={{ width: '38%' }} />
          </div>
          <p className="text-xs text-gray-500">Keep going! Complete 5 more to unlock advanced mock interviews.</p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {prepCategories.map((cat) => {
            const Icon = cat.icon;
            const progress = (cat.completed / cat.questions) * 100;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`bg-white border-2 rounded-xl p-5 text-left hover:shadow-md transition-all duration-150 ${
                  selectedCategory === cat.id ? 'border-orange-500' : 'border-gray-200'
                }`}
                data-testid={`category-${cat.id}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${cat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{cat.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{cat.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                  <span>{cat.completed} / {cat.questions} done</span>
                  <span className="font-semibold">{Math.round(progress)}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: `${progress}%` }} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Common Questions */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Common Interview Questions</h2>
            <button className="text-xs text-orange-600 font-semibold hover:text-orange-700">
              View All →
            </button>
          </div>
          <div className="space-y-3">
            {commonQuestions.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-gray-900">{item.q}</h3>
                    {item.locked && <Lock className="w-3.5 h-3.5 text-gray-400" />}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className={`px-2 py-0.5 rounded-full ${
                      item.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                      item.difficulty === 'Medium' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.difficulty}
                    </span>
                    <span>{item.category}</span>
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      {item.credits} credits
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleStartPractice(item.credits)}
                  disabled={item.locked}
                  className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                  data-testid={`practice-question-${i}`}
                >
                  <Play className="w-4 h-4" />
                  {item.locked ? 'Locked' : 'Practice'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Card */}
        <div className="mt-6 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Pro Tip</h3>
              <p className="text-sm text-gray-700 mb-3">
                Practice using the STAR method: Situation, Task, Action, Result. This structured approach helps you provide clear and compelling answers.
              </p>
              <button className="text-xs text-purple-700 font-semibold hover:text-purple-800 flex items-center gap-1">
                Learn STAR Method <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
