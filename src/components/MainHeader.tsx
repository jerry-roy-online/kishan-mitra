'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, X, UserPlus } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navigationItems = [
  {
    title: 'Home',
    href: '/'
  },
  {
    title: 'Farmers',
    href: '/farmers',
    submenu: [
      { title: 'Crop Guidance', href: '/farmers/crop-guidance' },
      { title: 'Soil Health', href: '/farmers/soil-health' },
      { title: 'Weather Alerts', href: '/farmers/weather-alerts' },
      { title: 'Government Schemes', href: '/farmers/government-schemes' },
      { title: 'Training Videos', href: '/farmers/training-videos' }
    ]
  },
  {
    title: 'Community',
    href: '/community',
    submenu: [
      { title: 'Farmer Discussions', href: '/community/discussions' },
      { title: 'Question & Answer', href: '/community/qna' },
      { title: 'Success Stories', href: '/community/success-stories' },
      { title: 'Local Groups', href: '/community/local-groups' }
    ]
  },
  {
    title: 'Marketplace',
    href: '/marketplace',
    submenu: [
      { title: 'Seeds', href: '/marketplace/seeds' },
      { title: 'Fertilizers', href: '/marketplace/fertilizers' },
      { title: 'Pesticides', href: '/marketplace/pesticides' },
      { title: 'Tools & Machinery', href: '/marketplace/tools-machinery' },
      { title: 'Organic Products', href: '/marketplace/organic-products' }
    ]
  },
  {
    title: 'Schemes',
    href: '/government-schemes',
    submenu: [
      { title: 'Central Schemes', href: '/government-schemes/central' },
      { title: 'State Schemes', href: '/government-schemes/state' },
      { title: 'Subsidy Calculator', href: '/government-schemes/subsidy-calculator' },
      { title: 'Application Guide', href: '/government-schemes/application-guide' },
      { title: 'Required Documents', href: '/government-schemes/documents' }
    ]
  },
  {
    title: 'Machinery',
    href: '/machinery',
    submenu: [
      { title: 'Tractor Rentals', href: '/machinery/tractor-rentals' },
      { title: 'Harvester Rentals', href: '/machinery/harvester-rentals' },
      { title: 'Drone Services', href: '/machinery/drone-services' },
      { title: 'Cold Storage', href: '/machinery/cold-storage' }
    ]
  },
  {
    title: 'Agriculture Care',
    href: '/agriculture-care',
    submenu: [
      { title: 'Crop Doctor', href: '/agriculture-care/crop-doctor' },
      { title: 'Veterinary Doctor', href: '/agriculture-care/veterinary-doctor' },
      { title: 'Disease Diagnosis', href: '/agriculture-care/disease-diagnosis' },
      { title: 'Ask an Expert', href: '/agriculture-care/ask-expert' }
    ]
  },
  {
    title: 'Weather',
    href: '/weather-analytics',
    submenu: [
      { title: 'Live Weather', href: '/weather-analytics/live-weather' },
      { title: 'Rainfall Prediction', href: '/weather-analytics/rainfall-prediction' },
      { title: 'Crop Advisory Based on Weather', href: '/weather-analytics/crop-advisory' },
      { title: 'Mandi Price Analytics', href: '/weather-analytics/price-analytics' },
      { title: 'Market Trend Reports', href: '/weather-analytics/market-reports' }
    ]
  },
  {
    title: 'Labs',
    href: '/labs',
    submenu: [
      { title: 'Soil Testing', href: '/labs/soil-testing' },
      { title: 'Water Testing', href: '/labs/water-testing' },
      { title: 'Crop Testing', href: '/labs/crop-testing' },
      { title: 'Upload Reports', href: '/labs/upload-reports' }
    ]
  },
  {
    title: 'Training',
    href: '/events-training',
    submenu: [
      { title: 'Upcoming Workshops', href: '/events-training/workshops' },
      { title: 'Offline Training', href: '/events-training/offline-training' },
      { title: 'Online Webinars', href: '/events-training/webinars' },
      { title: 'Agriculture Exhibitions', href: '/events-training/exhibitions' },
      { title: 'Registration Form', href: '/events-training/registration' }
    ]
  },
  {
    title: 'Buyers',
    href: '/buyers-traders',
    submenu: [
      { title: 'Buy Crops', href: '/buyers-traders/buy-crops' },
      { title: 'Create Requirement', href: '/buyers-traders/create-requirement' },
      { title: 'Connect with Farmers', href: '/buyers-traders/connect-farmers' }
    ]
  },
  {
    title: 'Services',
    href: '/services',
    submenu: [
      { title: 'Soil Testing', href: '/services/soil-testing' },
      { title: 'Water Testing', href: '/services/water-testing' },
      { title: 'Drone Spraying', href: '/services/drone-spraying' },
      { title: 'Farm Mapping', href: '/services/farm-mapping' },
      { title: 'Insurance Assistance', href: '/services/insurance-assistance' },
      { title: 'Loan Assistance', href: '/services/loan-assistance' }
    ]
  },
  {
    title: 'Resources',
    href: '/resources',
    submenu: [
      { title: 'Download Forms', href: '/resources/forms' },
      { title: 'Guides & eBooks', href: '/resources/guides' },
      { title: 'Policy Documents', href: '/resources/policies' },
      { title: 'Agriculture PDFs', href: '/resources/pdfs' },
      { title: 'Crop Calendar', href: '/resources/crop-calendar' }
    ]
  },
  {
    title: 'News',
    href: '/news',
    submenu: [
      { title: 'Agriculture News', href: '/news/agriculture-news' },
      { title: 'Government Updates', href: '/news/government-updates' },
      { title: 'Market Analysis', href: '/news/market-analysis' },
      { title: 'Weather Forecast', href: '/news/weather-forecast' }
    ]
  },
  {
    title: 'Contact',
    href: '/contact',
    submenu: [
      { title: 'Help & Support', href: '/contact/help-support' },
      { title: 'FAQ', href: '/contact/faq' },
      { title: 'Raise a Ticket', href: '/contact/raise-ticket' }
    ]
  }
];

export default function MainHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleJoinUs = (role: string) => {
    router.push(`/join-us?role=${role}`);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 hidden lg:block" suppressHydrationWarning={true}>
      <div className="container mx-auto px-4" suppressHydrationWarning={true}>
        {/* Desktop Navigation (lg and above) */}
        <div className="hidden lg:flex items-center justify-between h-16" suppressHydrationWarning={true}>
          {/* Desktop Navigation */}
          <div className="flex items-center space-x-1" suppressHydrationWarning={true}>
            <ul className="flex space-x-1">
              {navigationItems.map((item) => (
                <li key={item.title}>
                  {item.submenu ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="text-sm font-medium">
                          {item.title}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start" className="w-48">
                        {item.submenu.map((subItem) => (
                          <DropdownMenuItem key={subItem.title} asChild>
                            <Link href={subItem.href} className="w-full">
                              {subItem.title}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <Link href={item.href}>
                      <Button variant="ghost" className="text-sm font-medium">
                        {item.title}
                      </Button>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            
            {/* Join Us Button */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="default" className="ml-4 bg-green-600 hover:bg-green-700 text-white">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Join Us
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                <DropdownMenuItem onClick={() => handleJoinUs('farmer')}>
                  Farmer (Kishan)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleJoinUs('others')}>
                  Others
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Navigation (lg and below) */}
        <div className="lg:hidden" suppressHydrationWarning={true}>
          <div className="flex items-center justify-between h-16" suppressHydrationWarning={true}>
            <div className="flex items-center space-x-2" suppressHydrationWarning={true}>
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px] overflow-y-auto">
                  <div className="flex flex-col space-y-4 mt-8">
                    {navigationItems.map((item) => (
                      <div key={item.title} className="space-y-2">
                        {item.submenu ? (
                          <>
                            <h3 className="font-semibold text-lg">
                              {item.title}
                            </h3>
                            <div className="ml-4 space-y-1">
                              {item.submenu.map((subItem) => (
                                <Link
                                  key={subItem.title}
                                  href={subItem.href}
                                  className="block py-2 text-sm text-gray-600 hover:text-green-600 hover:bg-gray-50 rounded-md px-2"
                                  onClick={() => setIsOpen(false)}
                                >
                                  {subItem.title}
                                </Link>
                              ))}
                            </div>
                          </>
                        ) : (
                          <Link
                            href={item.href}
                            className="font-semibold text-lg block py-2 hover:text-green-600"
                            onClick={() => setIsOpen(false)}
                          >
                            {item.title}
                          </Link>
                        )}
                      </div>
                    ))}
                    
                    {/* Mobile Join Us Button */}
                    <div className="border-t pt-4 mt-6">
                      <h3 className="font-semibold text-lg mb-3">Join Us</h3>
                      <div className="space-y-2">
                        <Button
                          onClick={() => {
                            handleJoinUs('farmer');
                            setIsOpen(false);
                          }}
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <UserPlus className="h-4 w-4 mr-2" />
                          Farmer (Kishan)
                        </Button>
                        <Button
                          onClick={() => {
                            handleJoinUs('others');
                            setIsOpen(false);
                          }}
                          variant="outline"
                          className="w-full justify-start"
                        >
                          <UserPlus className="h-4 w-4 mr-2" />
                          Others
                        </Button>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
              
              <span className="font-bold text-green-700 text-lg">KrishiSeva</span>
            </div>

            {/* Join Us Button for Mobile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="default" size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                  <UserPlus className="h-4 w-4 mr-1" />
                  Join
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                <DropdownMenuItem onClick={() => handleJoinUs('farmer')}>
                  Farmer (Kishan)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleJoinUs('others')}>
                  Others
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
}