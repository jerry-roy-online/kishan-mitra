'use client';

import React from 'react';
import { Button } from './ui/button';
import { Phone, MessageCircle, Users, Video, ShoppingCart, Cloud, Stethoscope, FlaskConical, Leaf, Heart } from 'lucide-react';

const HeroSection = () => {
  // Add intersection observer for animations
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
  const features = [
    { icon: Users, text: '100% Free Farmer Registration', color: 'bg-blue-100 text-blue-600' },
    { icon: Video, text: 'Learn With Short & Long Videos', color: 'bg-purple-100 text-purple-600' },
    { icon: ShoppingCart, text: 'Buy Seeds, Tools, Machinery', color: 'bg-orange-100 text-orange-600' },
    { icon: Cloud, text: 'Get Weather & Mandi Prices', color: 'bg-sky-100 text-sky-600' },
    { icon: Stethoscope, text: 'Consult Agriculture & Veterinary Doctors', color: 'bg-red-100 text-red-600' },
    { icon: FlaskConical, text: 'Connect With Labs & Buyers', color: 'bg-indigo-100 text-indigo-600' }
  ];

  return (
    <section className="relative bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 min-h-screen flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-200 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-40 h-40 bg-emerald-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-1/3 w-28 h-28 bg-teal-200 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-16 items-center">
          {/* Left Column - Hero Content */}
          <div className="space-y-10 text-center xl:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mx-auto xl:mx-0 opacity-0 translate-y-8 transition-all duration-700 ease-out animate-on-scroll">
              <Leaf className="w-4 h-4" />
              Trusted by 50,000+ Farmers
            </div>

            {/* Main Heading */}
            <div className="space-y-6 opacity-0 translate-y-8 transition-all duration-700 ease-out animate-on-scroll">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
                Empowering Indian Farmers With{' '}
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  Smart Digital Support
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto xl:mx-0">
                Access expert help, marketplace, videos, services, and community – all in one platform. 
                Join thousands of farmers transforming their agricultural journey.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center xl:justify-start flex-wrap opacity-0 translate-y-8 transition-all duration-700 ease-out animate-on-scroll">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105"
              >
                <Heart className="w-5 h-5 mr-2" />
                Free Consultation
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300"
              >
                Get Free Support
              </Button>
              <Button 
                size="lg" 
                variant="ghost"
                className="text-green-700 hover:bg-green-50 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 justify-center xl:justify-start pt-6 opacity-0 translate-y-8 transition-all duration-700 ease-out animate-on-scroll">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-green-600">50K+</div>
                <div className="text-sm text-gray-600">Active Farmers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-green-600">24/7</div>
                <div className="text-sm text-gray-600">Expert Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-600">Free Access</div>
              </div>
            </div>
          </div>

          {/* Right Column - Consultation Card & Features */}
          <div className="space-y-8">
            {/* Consultation Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-white/20 opacity-0 translate-y-8 transition-all duration-700 ease-out animate-on-scroll">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="space-y-6 flex-1">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      <Phone className="w-3 h-3" />
                      Instant Support
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Free Consultation</h3>
                    <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                      Get personalized support from our agriculture experts. Available 24/7 for all your farming needs.
                    </p>
                  </div>
                  <Button 
                    size="lg" 
                    className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 w-full sm:w-auto flex items-center gap-3"
                  >
                    <Phone className="w-5 h-5" />
                    Call Now - It's Free
                  </Button>
                </div>
                
                {/* Enhanced Illustration */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-green-200 to-emerald-200 rounded-full flex items-center justify-center shadow-lg">
                      <div className="relative">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-300 to-emerald-300 rounded-full flex items-center justify-center shadow-inner">
                          <MessageCircle className="w-8 h-8 sm:w-10 sm:h-10 text-green-700" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                          <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 opacity-0 translate-y-8 transition-all duration-700 ease-out animate-on-scroll">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="bg-white/60 backdrop-blur-sm rounded-2xl p-5 hover:bg-white/80 transition-all duration-300 group hover:scale-105 border border-white/30">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-semibold text-gray-800 leading-tight">{feature.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;