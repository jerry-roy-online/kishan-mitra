"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  HelpCircle, 
  ShoppingCart, 
  User, 
  Shield, 
  Truck, 
  CreditCard, 
  RefreshCw, 
  Mail, 
  ChevronDown, 
  ChevronUp,
  Phone,
  MessageCircle,
  Clock,
  Star,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  Heart,
  ThumbsUp,
  Award,
  TrendingUp,
  BarChart3,
  Leaf,
  Globe,
  BookOpen,
  X
} from "lucide-react";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState<string | null>(null);
  const [popularSearches, setPopularSearches] = useState([
    'shipping', 'returns', 'payment', 'account', 'security'
  ]);

  // Enhanced FAQ categories with more comprehensive content
  const enhancedFaqCategories = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      description: 'Everything you need to know to begin your journey with us',
      icon: BookOpen,
      color: 'text-blue-600 bg-blue-50',
      questions: [
        {
          id: 'what-is-platform',
          question: 'What makes our platform unique and how can it benefit you?',
          answer: 'Our platform combines cutting-edge technology with user-centric design to deliver an unparalleled experience. We offer personalized solutions, 24/7 support, competitive pricing, and a commitment to continuous innovation. Our users report 40% increased efficiency and 60% cost savings compared to traditional alternatives.',
          tags: ['basics', 'overview', 'benefits'],
          helpful: 245,
          lastUpdated: '2024-01-15'
        },
        {
          id: 'create-account',
          question: 'How do I create an account and get started immediately?',
          answer: 'Creating an account takes less than 2 minutes! Click the "Sign Up" button, enter your email address, create a secure password, and verify your email. You\'ll receive a welcome guide with step-by-step instructions to maximize your experience from day one.',
          tags: ['registration', 'setup', 'account'],
          helpful: 189,
          lastUpdated: '2024-01-10'
        },
        {
          id: 'first-steps',
          question: 'What are the first steps after creating my account?',
          answer: 'After account creation, we recommend: 1) Complete your profile setup, 2) Explore our guided tour, 3) Set up your preferences, 4) Connect with our community, 5) Try our demo features. Our onboarding specialist will reach out within 24 hours to ensure your success.',
          tags: ['onboarding', 'tutorial', 'guide'],
          helpful: 156,
          lastUpdated: '2024-01-12'
        },
        {
          id: 'system-requirements',
          question: 'What are the system requirements and compatibility?',
          answer: 'Our platform works on all modern devices: Windows 10+, macOS 10.14+, iOS 12+, Android 8+. Supported browsers include Chrome, Firefox, Safari, and Edge. Minimum 4GB RAM recommended. Mobile apps available for iOS and Android with full feature parity.',
          tags: ['requirements', 'compatibility', 'technical'],
          helpful: 134,
          lastUpdated: '2024-01-08'
        },
        {
          id: 'free-trial',
          question: 'Is there a free trial and what features are included?',
          answer: 'Yes! Enjoy a 14-day free trial with full access to all premium features. No credit card required. Includes unlimited usage, priority support, advanced analytics, and all integrations. You can upgrade, downgrade, or cancel anytime during the trial.',
          tags: ['trial', 'pricing', 'features'],
          helpful: 201,
          lastUpdated: '2024-01-14'
        }
      ]
    },
    {
      id: 'orders-payments',
      title: 'Orders & Payments',
      description: 'Complete guide to ordering, billing, and payment processes',
      icon: CreditCard,
      color: 'text-green-600 bg-green-50',
      questions: [
        {
          id: 'payment-methods',
          question: 'What payment methods do you accept and how secure are they?',
          answer: 'We accept all major payment methods: Credit/Debit cards (Visa, Mastercard, Amex, Discover), PayPal, Apple Pay, Google Pay, Bank transfers, and Cryptocurrency. All transactions are encrypted with 256-bit SSL and processed through PCI-DSS compliant gateways. We never store payment information.',
          tags: ['payment', 'security', 'billing'],
          helpful: 312,
          lastUpdated: '2024-01-13'
        },
        {
          id: 'pricing-structure',
          question: 'How does your pricing structure work and what\'s included?',
          answer: 'We offer transparent, tiered pricing: Starter ($9/month), Professional ($29/month), Business ($79/month), and Enterprise (custom). All plans include core features, support, and updates. Higher tiers add advanced analytics, priority support, custom integrations, and dedicated account management.',
          tags: ['pricing', 'plans', 'features'],
          helpful: 278,
          lastUpdated: '2024-01-11'
        },
        {
          id: 'billing-cycle',
          question: 'Can I change my billing cycle and how does proration work?',
          answer: 'Absolutely! You can switch between monthly and annual billing anytime. Annual plans include 2 months free. Changes take effect immediately with prorated charges/credits applied to your next invoice. No fees for plan changes during billing cycles.',
          tags: ['billing', 'subscription', 'changes'],
          helpful: 145,
          lastUpdated: '2024-01-09'
        },
        {
          id: 'refund-policy',
          question: 'What is your refund policy and money-back guarantee?',
          answer: 'We offer a 30-day money-back guarantee on all plans. If you\'re not satisfied, contact our support team for a full refund. Refunds are processed within 5-7 business days. Partial refunds available for unused portions of annual plans. No questions asked!',
          tags: ['refund', 'guarantee', 'cancellation'],
          helpful: 198,
          lastUpdated: '2024-01-16'
        },
        {
          id: 'invoice-receipts',
          question: 'How do I access my invoices and payment history?',
          answer: 'Access all billing information in your Account Dashboard under "Billing & Payments." Download invoices, view payment history, update payment methods, and manage subscriptions. We email invoices automatically after each payment. Custom invoice formatting available for business accounts.',
          tags: ['invoice', 'receipt', 'billing'],
          helpful: 167,
          lastUpdated: '2024-01-07'
        },
        {
          id: 'tax-information',
          question: 'How are taxes calculated and what information is provided?',
          answer: 'Taxes are calculated based on your location and applicable laws. We handle VAT, GST, and sales tax automatically. Business customers can provide tax exemption certificates. Detailed tax breakdowns appear on all invoices. We comply with international tax regulations.',
          tags: ['tax', 'vat', 'compliance'],
          helpful: 89,
          lastUpdated: '2024-01-06'
        }
      ]
    },
    {
      id: 'shipping-delivery',
      title: 'Shipping & Delivery',
      description: 'Everything about shipping, tracking, and delivery processes',
      icon: Truck,
      color: 'text-purple-600 bg-purple-50',
      questions: [
        {
          id: 'shipping-options',
          question: 'What shipping options are available and what are the costs?',
          answer: 'We offer multiple shipping tiers: Standard (5-7 days, $5.99), Express (2-3 days, $12.99), Overnight (1 day, $24.99), and International (7-14 days, $19.99+). Free shipping on orders over $75. Real-time carrier rates available. All shipments include tracking and insurance.',
          tags: ['shipping', 'delivery', 'costs'],
          helpful: 234,
          lastUpdated: '2024-01-13'
        },
        {
          id: 'tracking-orders',
          question: 'How do I track my order and get delivery updates?',
          answer: 'Track orders in real-time through your account dashboard or using the tracking link sent via email/SMS. Get proactive notifications at every stage: processing, shipped, out for delivery, and delivered. Mobile app users receive push notifications. Live chat support available for delivery questions.',
          tags: ['tracking', 'delivery', 'updates'],
          helpful: 189,
          lastUpdated: '2024-01-12'
        },
        {
          id: 'delivery-issues',
          question: 'What should I do if there are delivery issues or delays?',
          answer: 'Contact our dedicated delivery support team immediately at delivery@company.com or 1-800-DELIVERY. We\'ll investigate with carriers, arrange redelivery, or expedite replacements. 24/7 support for urgent issues. Compensation available for significant delays.',
          tags: ['delivery', 'problems', 'support'],
          helpful: 156,
          lastUpdated: '2024-01-11'
        },
        {
          id: 'international-shipping',
          question: 'Do you ship internationally and what are the requirements?',
          answer: 'Yes! We ship to 150+ countries worldwide. International shipping includes customs documentation, duties/taxes calculation, and local carrier handoff. Delivery times vary by country (7-21 days). Some restrictions apply for certain products. Contact support for country-specific information.',
          tags: ['international', 'shipping', 'customs'],
          helpful: 98,
          lastUpdated: '2024-01-10'
        },
        {
          id: 'packaging-environmental',
          question: 'What packaging do you use and what are your environmental practices?',
          answer: 'We use eco-friendly, recyclable packaging materials. 95% of our packaging is made from recycled content. We offset carbon emissions for all shipments and partner with environmental organizations. Option to choose minimal packaging at checkout. Learn more about our sustainability initiatives.',
          tags: ['packaging', 'environmental', 'sustainability'],
          helpful: 178,
          lastUpdated: '2024-01-09'
        }
      ]
    },
    {
      id: 'account-management',
      title: 'Account Management',
      description: 'Managing your account, settings, and preferences',
      icon: User,
      color: 'text-orange-600 bg-orange-50',
      questions: [
        {
          id: 'account-security',
          question: 'How do I secure my account and what security features are available?',
          answer: 'Enable two-factor authentication (2FA), use strong passwords, and set up security questions. We offer login alerts, device management, session monitoring, and IP restrictions. Regular security audits and encryption protect your data. Biometric login available on mobile apps.',
          tags: ['security', 'authentication', 'protection'],
          helpful: 267,
          lastUpdated: '2024-01-15'
        },
        {
          id: 'profile-customization',
          question: 'How can I customize my profile and personalize my experience?',
          answer: 'Customize your dashboard, set preferences, upload profile pictures, create custom themes, and organize your workspace. Choose notification preferences, language settings, time zones, and display options. Advanced users can create custom workflows and automation rules.',
          tags: ['profile', 'customization', 'preferences'],
          helpful: 234,
          lastUpdated: '2024-01-14'
        },
        {
          id: 'password-reset',
          question: 'How do I reset my password and recover my account?',
          answer: 'Click "Forgot Password" on the login page, enter your email, and follow the secure link sent to your inbox. Reset links expire after 24 hours for security. For additional security, we\'ll verify your identity through multiple methods. Contact support for account recovery assistance.',
          tags: ['password', 'recovery', 'security'],
          helpful: 189,
          lastUpdated: '2024-01-13'
        },
        {
          id: 'data-privacy',
          question: 'How is my data protected and what privacy controls do I have?',
          answer: 'Your data is encrypted at rest and in transit using industry-standard protocols. We comply with GDPR, CCPA, and other privacy regulations. Control your data through privacy settings, download your data, or request deletion. We never sell personal information to third parties.',
          tags: ['privacy', 'data', 'security'],
          helpful: 201,
          lastUpdated: '2024-01-12'
        },
        {
          id: 'account-deletion',
          question: 'How can I delete my account and what happens to my data?',
          answer: 'Account deletion is available in Settings > Account > Delete Account. We\'ll permanently remove your personal data within 30 days, though some anonymized data may be retained for analytics. You can download your data before deletion. Subscription cancellations processed immediately.',
          tags: ['deletion', 'privacy', 'data'],
          helpful: 156,
          lastUpdated: '2024-01-11'
        }
      ]
    },
    {
      id: 'technical-support',
      title: 'Technical Support',
      description: 'Getting help with technical issues and troubleshooting',
      icon: Shield,
      color: 'text-red-600 bg-red-50',
      questions: [
        {
          id: 'contact-support',
          question: 'How do I contact technical support and what are the response times?',
          answer: 'Reach support 24/7 via live chat (instant), email (2-4 hours), phone (1-2 hours), or support tickets (4-8 hours). Premium customers get priority support with 30-minute response times. Emergency support available for critical issues. Knowledge base and community forums also available.',
          tags: ['support', 'contact', 'response'],
          helpful: 289,
          lastUpdated: '2024-01-16'
        },
        {
          id: 'troubleshooting-guide',
          question: 'Where can I find troubleshooting guides and self-help resources?',
          answer: 'Access our comprehensive knowledge base with 1000+ articles, video tutorials, step-by-step guides, and interactive troubleshooting tools. Community forums connect you with other users and experts. AI-powered help assistant provides instant answers to common questions.',
          tags: ['troubleshooting', 'help', 'resources'],
          helpful: 234,
          lastUpdated: '2024-01-15'
        },
        {
          id: 'bug-reports',
          question: 'How do I report bugs and what happens after I report them?',
          answer: 'Report bugs through the in-app feedback tool or support portal. Include screenshots, steps to reproduce, and system information. Critical bugs fixed within 24-48 hours. You\'ll receive updates on progress and testing invitations. Bug bounty program rewards security vulnerability reports.',
          tags: ['bugs', 'reporting', 'feedback'],
          helpful: 178,
          lastUpdated: '2024-01-14'
        },
        {
          id: 'feature-requests',
          question: 'Can I request new features and how does the process work?',
          answer: 'Submit feature requests through our feedback portal. Community votes on suggestions guide our development roadmap. Popular requests prioritized for implementation. You\'ll receive updates on feasibility, timeline, and beta testing opportunities. Some features implemented within weeks!',
          tags: ['features', 'requests', 'development'],
          helpful: 201,
          lastUpdated: '2024-01-13'
        },
        {
          id: 'system-status',
          question: 'Where can I check system status and maintenance schedules?',
          answer: 'View real-time system status at status.company.com with uptime metrics, incident reports, and maintenance schedules. Subscribe to status updates via email, SMS, or Slack. Planned maintenance announced 48 hours in advance. Historical performance data and SLA compliance reports available.',
          tags: ['status', 'maintenance', 'uptime'],
          helpful: 156,
          lastUpdated: '2024-01-12'
        }
      ]
    }
  ];

  // Filter categories based on search term and selected category
  const filteredCategories = enhancedFaqCategories.filter(category => {
    const matchesSearch = searchTerm === '' || 
      category.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.questions.some(q => 
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    
    const matchesCategory = selectedCategory === 'all' || category.id === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Toggle expanded state for FAQ items
  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  // Handle helpful feedback
  const handleHelpful = (questionId: string, wasHelpful: boolean) => {
    setShowFeedback(questionId);
    setTimeout(() => setShowFeedback(null), 3000);
    
    // Here you would typically send this feedback to your backend
    console.log(`Question ${questionId} marked as ${wasHelpful ? 'helpful' : 'not helpful'}`);
  };

  // Clear search
  const clearSearch = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  // Handle popular search click
  const handlePopularSearch = (term: string) => {
    setSearchTerm(term);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <HelpCircle className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            How Can We Help You?
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find answers to frequently asked questions, browse our comprehensive guides, 
            and get the support you need to succeed with our platform.
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search FAQs, topics, or keywords..."
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="lg:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {enhancedFaqCategories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Popular Searches */}
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-2">Popular searches:</p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map(term => (
                <button
                  key={term}
                  onClick={() => handlePopularSearch(term)}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        {searchTerm && (
          <div className="mb-6">
            <p className="text-gray-600">
              Found {filteredCategories.reduce((total, cat) => total + cat.questions.length, 0)} results 
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>
        )}

        {/* FAQ Categories */}
        <div className="space-y-8">
          {filteredCategories.map(category => (
            <div key={category.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Category Header */}
              <div className={`px-6 py-4 ${category.color}`}>
                <div className="flex items-center">
                  <div className="bg-white bg-opacity-20 p-2 rounded-lg mr-3">
                    <category.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">
                      {category.title}
                    </h2>
                    <p className="text-gray-600 text-sm mt-1">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Questions */}
              <div className="px-6 py-4 space-y-4">
                {category.questions.map(question => (
                  <div key={question.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    {/* Question Header */}
                    <button
                      onClick={() => toggleExpanded(question.id)}
                      className="w-full px-4 py-4 text-left bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset flex justify-between items-center transition-colors"
                    >
                      <div className="flex-1">
                        <h3 className="text-base font-medium text-gray-900 pr-4">
                          {question.question}
                        </h3>
                        <div className="flex items-center mt-2 space-x-2">
                          <div className="flex flex-wrap gap-1">
                            {question.tags.map(tag => (
                              <span
                                key={tag}
                                className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">
                            Updated: {question.lastUpdated}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">
                          {question.helpful} found helpful
                        </span>
                        {expandedItems.includes(question.id) ? (
                          <ChevronUp className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </button>

                    {/* Answer */}
                    {expandedItems.includes(question.id) && (
                      <div className="px-4 py-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {question.answer}
                        </p>
                        
                        {/* Helpful Feedback */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-gray-600">Was this helpful?</span>
                            <div className="flex space-x-1">
                              <button
                                onClick={() => handleHelpful(question.id, true)}
                                className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm hover:bg-green-200 transition-colors"
                              >
                                <ThumbsUp className="h-4 w-4 inline mr-1" />
                                Yes
                              </button>
                              <button
                                onClick={() => handleHelpful(question.id, false)}
                                className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition-colors"
                              >
                                <Heart className="h-4 w-4 inline mr-1" />
                                No
                              </button>
                            </div>
                          </div>
                          
                          {showFeedback === question.id && (
                            <div className="text-sm text-green-600 flex items-center">
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Thank you for your feedback!
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 p-6 rounded-full inline-flex mb-4">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No results found
            </h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or browse our categories above.
            </p>
            <button
              onClick={clearSearch}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Contact Support CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white mt-12">
          <h2 className="text-2xl font-bold mb-4">
            Still Need Help?
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Can\'t find what you\'re looking for? Our support team is here to help you 24/7. 
            Contact us via live chat, email, or phone for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center">
              <MessageCircle className="h-5 w-5 mr-2" />
              Live Chat
            </button>
            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors flex items-center justify-center">
              <Mail className="h-5 w-5 mr-2" />
              Email Support
            </button>
            <button className="bg-purple-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-800 transition-colors flex items-center justify-center">
              <Phone className="h-5 w-5 mr-2" />
              Call Us
            </button>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
                Knowledge Base
              </CardTitle>
              <CardDescription>
                Browse our comprehensive guides and tutorials
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Browse Articles
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="h-5 w-5 mr-2 text-green-600" />
                Community Forum
              </CardTitle>
              <CardDescription>
                Connect with other users and share experiences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                Join Discussion
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-purple-600" />
                Product Updates
              </CardTitle>
              <CardDescription>
                Stay informed about new features and improvements
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline" className="w-full">
                View Updates
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}