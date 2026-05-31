import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, ChevronRight, User, RefreshCw, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/common/Header';
import { toast } from 'sonner';
import axios from 'axios';

const API = process.env.REACT_APP_BACKEND_URL;

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! 👋 I'm your AI Career Coach. Ask me anything about your career and I'll help you make smarter decisions.",
  quickActions: [
    'Explore Career Paths',
    'Improve My Skills',
    'Interview Preparation',
    'Resume Advice',
    'Salary Insights'
  ]
};

export default function AICareerCoachPage() {
  const { user, token, credits, setCredits } = useApp();
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [questionsUsed, setQuestionsUsed] = useState(0);
  const sessionId = useRef(`coach-${Date.now()}`);
  const messagesEndRef = useRef(null);
  const firstName = user?.full_name?.split(' ')[0] || 'Alex';

  useEffect(() => {
    // Load existing messages
    if (token) loadMessages();
  }, [token]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadMessages = async () => {
    try {
      const res = await axios.get(`${API}/api/coach/messages`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const msgs = res.data.messages || [];
      if (msgs.length > 0) {
        // Pre-load example conversation if no messages
        const formatted = msgs.map(m => ({ role: m.role, content: m.content }));
        setMessages([WELCOME_MESSAGE, ...formatted]);
      } else {
        // Pre-load example conversation
        setMessages([
          WELCOME_MESSAGE,
          {
            role: 'user',
            content: 'What are the best next career moves for me based on my background?'
          },
          {
            role: 'assistant',
            content: `Based on your experience, here are the top career paths you can explore:\n\nI'll analyze your background and suggest personalized options. Please send me a message to get started!`,
            careerCards: [
              { icon: '⭐', title: 'Customer Experience Manager', demand: 'High demand', match: 'Great match', salary: '$70K–$95K' },
              { icon: '⚙️', title: 'Operations Manager', demand: 'High demand', match: 'Strong match', salary: '$65K–$90K' },
              { icon: '📊', title: 'Project Manager', demand: 'High demand', match: 'Good match', salary: '$75K–$105K' },
            ],
            followUps: [
              'Show roadmap for CX Manager',
              'How to transition to Ops Manager?',
              'Skills I should build',
              'More options'
            ]
          }
        ]);
        setQuestionsUsed(1);
      }
    } catch (e) {}
  };

  const sendMessage = async (text) => {
    if (!text?.trim() || loading) return;
    const msg = text.trim();
    setInput('');
    setLoading(true);

    const userMsg = { role: 'user', content: msg };
    setMessages(prev => [...prev, userMsg]);

    try {
      const res = await axios.post(`${API}/api/coach/chat`, {
        message: msg,
        session_id: sessionId.current
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const aiMsg = { role: 'assistant', content: res.data.response };
      setMessages(prev => [...prev, aiMsg]);
      setQuestionsUsed(res.data.questions_today || questionsUsed + 1);
    } catch (e) {
      const errMsg = { role: 'assistant', content: "I'm having trouble responding right now. Please try again." };
      setMessages(prev => [...prev, errMsg]);
      toast.error('Failed to get response');
    } finally {
      setLoading(false);
    }
  };

  const QUICK_ACTIONS = [
    { icon: '📝', label: 'Improve my resume' },
    { icon: '💰', label: 'Salary negotiation' },
    { icon: '🎯', label: 'Interview tips' },
    { icon: '🔄', label: 'Career change' },
    { icon: '💡', label: 'Skill advice' },
  ];

  const POPULAR_TOPICS = [
    'Career Change Guidance',
    'Resume & Profile Advice',
    'Interview Preparation',
    'Salary & Negotiation',
    'Skill Development',
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <Header title="AI Career Coach" />
      <div className="max-w-[1200px] mx-auto px-6 py-6">
        <div className="flex gap-6">
          {/* Main Chat */}
          <div className="flex-1 min-w-0 flex flex-col">
            <div className="bg-white border border-gray-200 rounded-2xl flex flex-col" style={{ height: 'calc(100vh - 160px)' }}>
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <div>
                  <h1 className="text-base font-bold text-gray-900 flex items-center gap-2">
                    AI Career Coach
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Free</span>
                  </h1>
                  <p className="text-xs text-gray-500">Your personal AI coach to guide your career, skills, and growth.</p>
                </div>
                <button
                  onClick={loadMessages}
                  className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors duration-150"
                >
                  <RefreshCw className="w-3 h-3" /> Conversation History
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.map((msg, i) => (
                  <div key={i}>
                    {msg.role === 'user' ? (
                      <div className="flex justify-end">
                        <div className="max-w-[70%]">
                          <div className="bg-gray-100 rounded-2xl rounded-tr-sm px-4 py-2.5">
                            <p className="text-sm text-gray-800">{msg.content}</p>
                          </div>
                          <p className="text-[10px] text-gray-400 text-right mt-1">You • {new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-2.5">
                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <MessageSquare className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-2.5 shadow-sm">
                            <p className="text-sm text-gray-800 whitespace-pre-wrap">{msg.content}</p>
                            {/* Career Cards */}
                            {msg.careerCards && (
                              <div className="mt-3 space-y-2">
                                {msg.careerCards.map((card, j) => (
                                  <div
                                    key={j}
                                    className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-2.5 hover:border-orange-300 cursor-pointer transition-colors duration-150"
                                    onClick={() => sendMessage(`Tell me more about ${card.title}`)}
                                  >
                                    <div className="flex items-center gap-2">
                                      <span className="text-base">{card.icon}</span>
                                      <div>
                                        <p className="text-xs font-semibold text-gray-900">{card.title}</p>
                                        <p className="text-[10px] text-gray-500">{card.demand} · {card.match} · {card.salary}</p>
                                      </div>
                                    </div>
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                                  </div>
                                ))}
                              </div>
                            )}
                            {/* Quick actions */}
                            {msg.quickActions && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {msg.quickActions.map((a, j) => (
                                  <button
                                    key={j}
                                    onClick={() => sendMessage(a)}
                                    className="text-[11px] bg-orange-50 text-orange-700 border border-orange-200 px-2.5 py-1 rounded-full hover:bg-orange-100 transition-colors duration-150"
                                  >
                                    {a}
                                  </button>
                                ))}
                              </div>
                            )}
                            {/* Follow-ups */}
                            {msg.followUps && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {msg.followUps.map((f, j) => (
                                  <button
                                    key={j}
                                    onClick={() => sendMessage(f)}
                                    className="text-[11px] bg-gray-50 text-gray-600 border border-gray-200 px-2.5 py-1 rounded-full hover:bg-gray-100 transition-colors duration-150"
                                  >
                                    {f}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                          <p className="text-[10px] text-gray-400 mt-1 ml-1">AI Coach • {new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                {loading && (
                  <div className="flex gap-2.5">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'0ms'}} />
                        <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'150ms'}} />
                        <span className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{animationDelay:'300ms'}} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-gray-100 p-4">
                <div className="flex flex-wrap gap-2 mb-3">
                  {QUICK_ACTIONS.map(a => (
                    <button
                      key={a.label}
                      onClick={() => sendMessage(a.label)}
                      className="flex items-center gap-1 text-[11px] bg-white border border-gray-200 text-gray-600 px-2.5 py-1 rounded-full hover:bg-gray-50 transition-colors duration-150"
                    >
                      <span>{a.icon}</span> {a.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage(input)}
                    placeholder="Ask anything about your career..."
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50"
                    data-testid="coach-input"
                  />
                  <button
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim() || loading}
                    className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white hover:bg-orange-600 transition-colors duration-150 disabled:opacity-50"
                    data-testid="coach-send-btn"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="hidden xl:block w-64 flex-shrink-0 space-y-4">
            {/* Usage */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">AI Coaching Usage</h4>
              <div className="flex justify-center mb-3">
                <div className="relative w-20 h-20">
                  <svg width="80" height="80" className="-rotate-90">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="#E5E7EB" strokeWidth="6" />
                    <circle cx="40" cy="40" r="32" fill="none" stroke="#F97316" strokeWidth="6"
                      strokeDasharray={2 * Math.PI * 32}
                      strokeDashoffset={2 * Math.PI * 32 * (1 - questionsUsed / 10)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-bold text-gray-900">{questionsUsed}/10</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-center text-gray-600 mb-1">Free Questions Used</p>
              <p className="text-xs text-center text-gray-500">{10 - questionsUsed} questions left today</p>
              <p className="text-[10px] text-center text-gray-400 mt-1">Resets in 14h 32m</p>
            </div>

            {/* Popular Topics */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">Popular Topics</h4>
              <div className="space-y-2">
                {POPULAR_TOPICS.map(t => (
                  <button
                    key={t}
                    onClick={() => sendMessage(t)}
                    className="flex items-center justify-between w-full text-xs text-gray-700 hover:text-orange-600 py-1 transition-colors duration-150"
                  >
                    {t}
                    <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>

            {/* Expert CTA */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-1">Get Expert Guidance</h4>
              <p className="text-xs text-gray-500 mb-3">Talk to real industry experts for personalized career advice.</p>
              <button
                onClick={() => toast.info('Expert guidance coming soon!')}
                className="w-full py-2.5 bg-orange-500 text-white rounded-xl text-xs font-semibold hover:bg-orange-600 transition-colors duration-150"
              >
                Talk to Industry Expert →
              </button>
            </div>

            {/* Pro Tip */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <p className="text-xs font-semibold text-blue-900 mb-1">Pro Tip</p>
              <p className="text-[11px] text-blue-700">Be specific with your questions to get the most accurate and helpful advice from AI.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
