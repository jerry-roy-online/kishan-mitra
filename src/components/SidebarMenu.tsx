'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, ChevronRight, Home, Users, ShoppingCart, BookOpen, Settings, Cloud, Wrench, Leaf, Microscope, GraduationCap, Handshake, Phone, Mail, FileText, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MenuItem {
  name: string;
  icon: React.ReactNode;
  href: string;
  submenu?: MenuItem[];
}

const SidebarMenu: React.FC<SidebarMenuProps> = ({ isOpen, onClose }) => {
  const router = useRouter();
  const [openSubmenus, setOpenSubmenus] = useState<string[]>([]);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  const toggleSubmenu = (menuName: string) => {
    setOpenSubmenus(prev => 
      prev.includes(menuName) 
        ? prev.filter(name => name !== menuName)
        : [...prev, menuName]
    );
    setActiveSubmenu(activeSubmenu === menuName ? null : menuName);
  };

  const handleNavigation = (href: string) => {
    router.push(href);
    onClose();
  };

  const menuItems: MenuItem[] = [
    {
      name: 'Home',
      icon: <Home className="w-5 h-5" />,
      href: '/'
    },
    {
      name: 'Farmers',
      icon: <Users className="w-5 h-5" />,
      href: '/farmers',
      submenu: [
        { name: 'Farmer Profiles', icon: '👨‍🌾', href: '/farmers/profiles' },
        { name: 'Farmer Groups', icon: '👥', href: '/farmers/groups' },
        { name: 'Success Stories', icon: '⭐', href: '/farmers/stories' }
      ]
    },
    {
      name: 'Community',
      icon: <Users className="w-5 h-5" />,
      href: '/community',
      submenu: [
        { name: 'Discussion Forum', icon: '💬', href: '/community/forum' },
        { name: 'Expert Q&A', icon: '❓', href: '/community/expert-qa' },
        { name: 'Events', icon: '📅', href: '/community/events' }
      ]
    },
    {
      name: 'Marketplace',
      icon: <ShoppingCart className="w-5 h-5" />,
      href: '/marketplace',
      submenu: [
        { name: 'Buy Products', icon: '🛒', href: '/marketplace/buy' },
        { name: 'Sell Produce', icon: '💰', href: '/marketplace/sell' },
        { name: 'Price Comparison', icon: '📊', href: '/marketplace/prices' }
      ]
    },
    {
      name: 'Schemes',
      icon: <BookOpen className="w-5 h-5" />,
      href: '/schemes',
      submenu: [
        { name: 'Central Schemes', icon: '🏛️', href: '/schemes/central' },
        { name: 'State Schemes', icon: '🏠', href: '/schemes/state' },
        { name: 'Application Status', icon: '📋', href: '/schemes/status' }
      ]
    },
    {
      name: 'Machinery',
      icon: <Wrench className="w-5 h-5" />,
      href: '/machinery',
      submenu: [
        { name: 'Buy Equipment', icon: '🚜', href: '/machinery/buy' },
        { name: 'Rent Equipment', icon: '⏰', href: '/machinery/rent' },
        { name: 'Maintenance Tips', icon: '🔧', href: '/machinery/tips' }
      ]
    },
    {
      name: 'Agriculture Care',
      icon: <Leaf className="w-5 h-5" />,
      href: '/agriculture-care',
      submenu: [
        { name: 'Crop Advisory', icon: '🌱', href: '/agriculture-care/crops' },
        { name: 'Pest Control', icon: '🐛', href: '/agriculture-care/pests' },
        { name: 'Soil Health', icon: '🌍', href: '/agriculture-care/soil' }
      ]
    },
    {
      name: 'Weather',
      icon: <Cloud className="w-5 h-5" />,
      href: '/weather',
      submenu: [
        { name: 'Current Weather', icon: '🌤️', href: '/weather/current' },
        { name: 'Forecast', icon: '📈', href: '/weather/forecast' },
        { name: 'Alerts', icon: '⚠️', href: '/weather/alerts' }
      ]
    },
    {
      name: 'Labs',
      icon: <Microscope className="w-5 h-5" />,
      href: '/labs',
      submenu: [
        { name: 'Soil Testing', icon: '🧪', href: '/labs/soil-testing' },
        { name: 'Water Testing', icon: '💧', href: '/labs/water-testing' },
        { name: 'Seed Testing', href: '/labs/seed-testing', icon: '🌾' }
      ]
    },
    {
      name: 'Training',
      icon: <GraduationCap className="w-5 h-5" />,
      href: '/training',
      submenu: [
        { name: 'Online Courses', icon: '💻', href: '/training/courses' },
        { name: 'Workshops', icon: '🎓', href: '/training/workshops' },
        { name: 'Certifications', icon: '📜', href: '/training/certifications' }
      ]
    },
    {
      name: 'Buyers',
      icon: <Handshake className="w-5 h-5" />,
      href: '/buyers',
      submenu: [
        { name: 'Buyer Directory', icon: '📋', href: '/buyers/directory' },
        { name: 'Requirements', icon: '📋', href: '/buyers/requirements' },
        { name: 'Contracts', icon: '🤝', href: '/buyers/contracts' }
      ]
    },
    {
      name: 'Services',
      icon: <Settings className="w-5 h-5" />,
      href: '/services',
      submenu: [
        { name: 'Consulting', icon: '💼', href: '/services/consulting' },
        { name: 'Insurance', icon: '🛡️', href: '/services/insurance' },
        { name: 'Finance', icon: '💳', href: '/services/finance' }
      ]
    },
    {
      name: 'Resources',
      icon: <FileText className="w-5 h-5" />,
      href: '/resources',
      submenu: [
        { name: 'Documents', icon: '📄', href: '/resources/documents' },
        { name: 'Videos', icon: '🎥', href: '/resources/videos' },
        { name: 'Downloads', icon: '📥', href: '/resources/downloads' }
      ]
    },
    {
      name: 'News',
      icon: <Newspaper className="w-5 h-5" />,
      href: '/news',
      submenu: [
        { name: 'Latest News', icon: '📰', href: '/news/latest' },
        { name: 'Market Updates', icon: '📈', href: '/news/market' },
        { name: 'Policy Updates', icon: '🏛️', href: '/news/policy' }
      ]
    },
    {
      name: 'Contact',
      icon: <Phone className="w-5 h-5" />,
      href: '/contact',
      submenu: [
        { name: 'Support', icon: '📞', href: '/contact/support' },
        { name: 'Feedback', icon: '💬', href: '/contact/feedback' },
        { name: 'Office Locations', icon: '📍', href: '/contact/locations' }
      ]
    }
  ];

  // Close sidebar on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={onClose}
          suppressHydrationWarning
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 right-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}
      suppressHydrationWarning={true}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200" suppressHydrationWarning={true}>
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <Button
            variant="ghost"
            size="sm"
            className="p-1 hover:bg-gray-100"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Menu Items */}
        <div className="flex-1 overflow-y-auto" suppressHydrationWarning={true}>
          <div className="p-2" suppressHydrationWarning={true}>
            {menuItems.map((item) => (
              <div key={item.name} className="mb-1">
                <Button
                  variant="ghost"
                  className="w-full justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  onClick={() => item.submenu ? toggleSubmenu(item.name) : handleNavigation(item.href)}
                >
                  <div className="flex items-center space-x-3" suppressHydrationWarning={true}>
                    <div className="text-gray-600" suppressHydrationWarning={true}>{item.icon}</div>
                    <span className="text-sm font-medium text-gray-900">{item.name}</span>
                  </div>
                  {item.submenu && (
                    <ChevronRight className={`
                      w-4 h-4 text-gray-400 transition-transform duration-200
                      ${openSubmenus.includes(item.name) ? 'rotate-90' : ''}
                    `} />
                  )}
                </Button>

                {/* Submenu */}
                {item.submenu && openSubmenus.includes(item.name) && (
                  <div className="ml-4 mt-1 space-y-1 animate-in slide-in-from-left-2 duration-200">
                    {item.submenu.map((subItem) => (
                      <Button
                        key={subItem.name}
                        variant="ghost"
                        className="w-full justify-start items-center p-2 hover:bg-gray-50 rounded-md transition-colors"
                        onClick={() => handleNavigation(subItem.href)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="text-gray-500" suppressHydrationWarning={true}>
                            {subItem.icon && typeof subItem.icon === 'string' ? (
                              <span className="text-sm">{subItem.icon}</span>
                            ) : subItem.icon && typeof subItem.icon !== 'string' ? (
                              subItem.icon
                            ) : null}
                          </div>
                          <span className="text-sm text-gray-700">{subItem.name}</span>
                        </div>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50" suppressHydrationWarning={true}>
          <div className="space-y-2" suppressHydrationWarning={true}>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              onClick={() => handleNavigation('/support')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Contact Support
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full justify-start"
              onClick={() => handleNavigation('/feedback')}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Feedback
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SidebarMenu;