import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  Check, Sparkles, Crown, Zap, X, ChevronRight
} from 'lucide-react';
import { toast } from 'sonner';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    description: 'Perfect for getting started',
    features: [
      { text: '1,000 career credits/month', included: true },
      { text: '10 AI job matches', included: true },
      { text: 'Basic resume parsing', included: true },
      { text: '3 AI coach questions/month', included: true },
      { text: 'Career path suggestions', included: true },
      { text: 'Email support', included: true },
      { text: 'Advanced AI recommendations', included: false },
      { text: 'Unlimited job applications', included: false },
      { text: 'Resume optimization', included: false },
      { text: 'Priority support', included: false },
    ],
    cta: 'Current Plan',
    highlighted: false,
    current: true,
  },
  {
    name: 'Premium',
    price: '₹499',
    period: '/month',
    description: 'Best for active job seekers',
    features: [
      { text: '3,000 career credits/month', included: true },
      { text: 'Unlimited AI job matches', included: true },
      { text: 'Advanced resume parsing', included: true },
      { text: 'Unlimited AI coach questions', included: true },
      { text: 'Personalized career roadmap', included: true },
      { text: 'AI resume optimization', included: true },
      { text: 'LinkedIn profile review', included: true },
      { text: 'Interview preparation', included: true },
      { text: 'Salary insights', included: true },
      { text: 'Priority email support', included: true },
    ],
    cta: 'Upgrade Now',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For teams and organizations',
    features: [
      { text: 'Unlimited credits', included: true },
      { text: 'Team dashboard', included: true },
      { text: 'Bulk resume processing', included: true },
      { text: 'Custom AI training', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'API access', included: true },
      { text: 'White-label options', included: true },
      { text: 'SSO integration', included: true },
      { text: 'Advanced analytics', included: true },
      { text: '24/7 phone support', included: true },
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

const faqs = [
  {
    q: 'What are career credits?',
    a: 'Credits are used for premium actions like AI job matching, resume optimization, and coach interactions. They renew monthly.'
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes! You can cancel your subscription at any time. Your access will continue until the end of your billing period.'
  },
  {
    q: 'Do unused credits roll over?',
    a: 'No, credits expire at the end of each billing cycle. However, Premium users get a generous monthly allowance.'
  },
  {
    q: 'Is there a free trial for Premium?',
    a: 'Yes! All new users get 7 days of Premium features free when they sign up.'
  },
];

export default function PricingPage() {
  const navigate = useNavigate();
  const { isLoggedIn, credits } = useApp();

  const handleUpgrade = (planName) => {
    if (planName === 'Enterprise') {
      toast.info('Contact sales at sales@careervibe.com');
    } else if (planName === 'Premium') {
      toast.success('Premium upgrade coming soon!');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 mb-3">PRICING</p>
          <h1 className="text-4xl font-bold text-gray-900 mb-3" data-testid="pricing-page-title">
            Choose Your Plan
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Start free, upgrade when you're ready. All plans include core features to help you find the right job.
          </p>
          {isLoggedIn && (
            <div className="mt-4 inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">
              <Zap className="w-4 h-4" />
              You have {credits} credits remaining
            </div>
          )}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative bg-white rounded-2xl p-6 border-2 transition-shadow duration-150 ${
                plan.highlighted
                  ? 'border-orange-500 shadow-xl'
                  : 'border-gray-200 hover:shadow-md'
              }`}
              data-testid={`plan-${plan.name.toLowerCase()}`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  {plan.badge}
                </span>
              )}
              {plan.current && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                  Current Plan
                </span>
              )}

              <div className="text-center mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 ${
                  plan.name === 'Premium' ? 'bg-orange-100' :
                  plan.name === 'Enterprise' ? 'bg-purple-100' : 'bg-blue-100'
                }`}>
                  {plan.name === 'Premium' ? <Crown className="w-6 h-6 text-orange-600" /> :
                   plan.name === 'Enterprise' ? <Sparkles className="w-6 h-6 text-purple-600" /> :
                   <Zap className="w-6 h-6 text-blue-600" />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  {plan.period && <span className="text-gray-500 text-sm mb-1.5">{plan.period}</span>}
                </div>
              </div>

              <button
                onClick={() => handleUpgrade(plan.name)}
                disabled={plan.current}
                className={`w-full py-3 rounded-xl font-semibold text-sm mb-6 transition-colors duration-150 ${
                  plan.highlighted
                    ? 'bg-orange-500 text-white hover:bg-orange-600'
                    : plan.current
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
                data-testid={`cta-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </button>

              <div className="space-y-3">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-2">
                    {feature.included ? (
                      <Check className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-gray-300 mt-0.5 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${
                      feature.included ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        {!isLoggedIn && (
          <div className="mt-12 text-center bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">Ready to Transform Your Career?</h2>
            <p className="text-orange-100 mb-6">Join 50,000+ professionals finding better opportunities</p>
            <button
              onClick={() => navigate('/signup')}
              className="bg-white text-orange-600 px-8 py-3 rounded-xl font-bold hover:bg-orange-50 transition-colors duration-150 inline-flex items-center gap-2"
            >
              Get Started Free <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
