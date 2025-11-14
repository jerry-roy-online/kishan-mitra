'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Home, Users, ShoppingCart, MessageSquare, Menu } from 'lucide-react';
import CartIcon from '@/components/CartIcon';
import { Button } from '@/components/ui/button';
import SidebarMenu from './SidebarMenu';

const MobileFooter: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [showMenu, setShowMenu] = useState(false);

  const navigationItems = [
    {
      name: 'Home',
      icon: '\u{1F3E0}',
      href: '/',
      active: pathname === '/'
    },
    {
      name: 'Market',
      icon: '\u{1F3EA}', // 🏪 - store/market emoji
      href: '/marketplace',
      active: pathname === '/marketplace'
    },
    {
      name: 'Videos',
      icon: '\u{1F3AC}',
      href: '/videos',
      active: pathname === '/videos'
    },
    {
      name: 'Help',
      icon: '\u{1F198}',
      href: '/help',
      active: pathname === '/help'
    }
  ];



  return (
    <>
      {/* Mobile Footer - Basic Clean Design */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-30 md:hidden" suppressHydrationWarning={true}>
        <div className="flex justify-around items-center py-2 gap-1" suppressHydrationWarning={true}>
          {navigationItems.map((item, index) => (
            <button
              key={index}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors ${
                item.active 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
              onClick={() => router.push(item.href)}
              suppressHydrationWarning={true}
            >
              <span className="text-lg" suppressHydrationWarning={true}>{item.icon}</span>
            </button>
          ))}
          

          
          {/* Menu Button */}
          <button
            className="flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors text-gray-600 hover:text-gray-900 hover:bg-gray-50"
            onClick={() => setShowMenu(true)}
            suppressHydrationWarning={true}
          >
            <span className="text-lg" suppressHydrationWarning={true}>☰</span>
          </button>
        </div>
      </div>

      {/* Sidebar Menu */}
      <SidebarMenu isOpen={showMenu} onClose={() => setShowMenu(false)} />
    </>
  );
};

export default MobileFooter;