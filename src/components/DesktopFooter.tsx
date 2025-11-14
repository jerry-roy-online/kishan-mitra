import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const DesktopFooter = () => {
  return (
    <footer className="hidden lg:block bg-gray-900 text-white mt-auto" suppressHydrationWarning={true}>
      <div className="container mx-auto px-4 py-12" suppressHydrationWarning={true}>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8" suppressHydrationWarning={true}>
          {/* Company Info */}
          <div className="space-y-4" suppressHydrationWarning={true}>
            <div className="flex items-center space-x-2" suppressHydrationWarning={true}>
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center" suppressHydrationWarning={true}>
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <h3 className="text-xl font-bold">KrishiSeva</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Empowering farmers and agricultural professionals with comprehensive digital solutions. 
              Connect, trade, and grow with India's leading agricultural platform.
            </p>
            <div className="flex space-x-4" suppressHydrationWarning={true}>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4" suppressHydrationWarning={true}>
            <h4 className="text-lg font-semibold text-green-400">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Services</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Press Kit</a></li>
            </ul>
          </div>

          {/* For Users */}
          <div className="space-y-4" suppressHydrationWarning={true}>
            <h4 className="text-lg font-semibold text-green-400">For Users</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Safety Guidelines</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4" suppressHydrationWarning={true}>
            <h4 className="text-lg font-semibold text-green-400">Contact Us</h4>
            <div className="space-y-3 text-sm" suppressHydrationWarning={true}>
              <div className="flex items-start space-x-3" suppressHydrationWarning={true}>
                <Phone className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div suppressHydrationWarning={true}>
                  <p className="text-gray-300">Toll Free: 1800-123-KRISHI</p>
                  <p className="text-gray-300">Support: +91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" suppressHydrationWarning={true}>
                <Mail className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div suppressHydrationWarning={true}>
                  <p className="text-gray-300">support@krishiseva.com</p>
                  <p className="text-gray-300">partnerships@krishiseva.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3" suppressHydrationWarning={true}>
                <MapPin className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                <div suppressHydrationWarning={true}>
                  <p className="text-gray-300">KrishiSeva Headquarters</p>
                  <p className="text-gray-300">123 Agricultural Tech Park</p>
                  <p className="text-gray-300">Pune, Maharashtra 411001</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-700 pt-8 mb-8" suppressHydrationWarning={true}>
          <div className="max-w-2xl mx-auto text-center" suppressHydrationWarning={true}>
            <h4 className="text-lg font-semibold text-green-400 mb-2">Stay Updated</h4>
            <p className="text-gray-300 text-sm mb-4">
              Get the latest agricultural news, market prices, and farming tips delivered to your inbox
            </p>
            <div className="flex max-w-md mx-auto" suppressHydrationWarning={true}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-600 rounded-l-lg focus:outline-none focus:border-green-400 text-white placeholder-gray-400"
              />
              <button className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-r-lg transition-colors font-medium">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6" suppressHydrationWarning={true}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0" suppressHydrationWarning={true}>
            <div className="flex flex-wrap justify-center md:justify-start space-x-6 text-sm text-gray-400" suppressHydrationWarning={true}>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
            <div className="text-sm text-gray-400" suppressHydrationWarning={true}>
              © {new Date().getFullYear()} KrishiSeva. All rights reserved. Made with ❤️ for Indian farmers.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default DesktopFooter;