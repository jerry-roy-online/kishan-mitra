'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Home, ArrowRight, Sparkles } from 'lucide-react';

interface RoleConfig {
  name: string;
  emoji: string;
  color: string;
  dashboardFeatures: string[];
}

const roleConfigs: Record<string, RoleConfig> = {
  farmer: {
    name: 'Farmer',
    emoji: '🌾',
    color: 'text-green-600',
    dashboardFeatures: ['Crop Management', 'Weather Alerts', 'Market Prices', 'Expert Consultation']
  },
  vendor: {
    name: 'Vendor / Supplier',
    emoji: '🏪',
    color: 'text-blue-600',
    dashboardFeatures: ['Product Catalog', 'Order Management', 'Customer Analytics', 'Inventory Tracking']
  },
  'agriculture-doctor': {
    name: 'Agriculture Doctor',
    emoji: '🌱',
    color: 'text-emerald-600',
    dashboardFeatures: ['Patient Management', 'Consultation Booking', 'Crop Health Records', 'Treatment History']
  },
  'veterinary-doctor': {
    name: 'Veterinary Doctor',
    emoji: '🐄',
    color: 'text-purple-600',
    dashboardFeatures: ['Animal Records', 'Appointment Scheduling', 'Treatment Plans', 'Medicine Inventory']
  },
  'lab-tester': {
    name: 'Lab Tester',
    emoji: '🧪',
    color: 'text-orange-600',
    dashboardFeatures: ['Sample Management', 'Test Reports', 'Client Database', 'Quality Control']
  },
  'machinery-provider': {
    name: 'Machinery Rental Provider',
    emoji: '🚜',
    color: 'text-yellow-600',
    dashboardFeatures: ['Equipment Catalog', 'Booking Calendar', 'Rental Analytics', 'Maintenance Schedule']
  },
  buyer: {
    name: 'Buyer / Trader',
    emoji: '🛒',
    color: 'text-indigo-600',
    dashboardFeatures: ['Product Sourcing', 'Supplier Network', 'Price Comparison', 'Order Tracking']
  },
  'transport-provider': {
    name: 'Transport Provider',
    emoji: '🚛',
    color: 'text-red-600',
    dashboardFeatures: ['Route Planning', 'Load Management', 'Customer Tracking', 'Vehicle Monitoring']
  },
  trainer: {
    name: 'Trainer / Expert',
    emoji: '👨‍🏫',
    color: 'text-teal-600',
    dashboardFeatures: ['Course Management', 'Student Progress', 'Training Calendar', 'Resource Library']
  },
  government: {
    name: 'Government / Finance',
    emoji: '🏛️',
    color: 'text-gray-600',
    dashboardFeatures: ['Scheme Management', 'Application Processing', 'Beneficiary Tracking', 'Report Generation']
  },
  'news-provider': {
    name: 'News & Data Provider',
    emoji: '📰',
    color: 'text-cyan-600',
    dashboardFeatures: ['Content Management', 'Analytics Dashboard', 'Subscriber Management', 'News Publishing']
  }
};

function SuccessPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  const roleId = searchParams.get('role') || '';
  const roleConfig = roleConfigs[roleId];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !roleConfig) {
    return null;
  }

  const goToDashboard = () => {
    router.push('/dashboard');
  };

  const goHome = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-8" suppressHydrationWarning={true}>
      <div className="container mx-auto px-4 max-w-2xl" suppressHydrationWarning={true}>
        <Card className="shadow-2xl border-0" suppressHydrationWarning={true}>
          <CardHeader className="text-center pb-8" suppressHydrationWarning={true}>
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6" suppressHydrationWarning={true}>
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900 mb-2" suppressHydrationWarning={true}>
              Congratulations! 🎉
            </CardTitle>
            <CardDescription className="text-lg text-gray-600" suppressHydrationWarning={true}>
              Welcome to KrishiSeva Community
            </CardDescription>
          </CardHeader>
          
          <CardContent className="text-center px-8" suppressHydrationWarning={true}>
            <div className="mb-8" suppressHydrationWarning={true}>
              <div className="flex items-center justify-center mb-4" suppressHydrationWarning={true}>
                <span className="text-4xl mr-3" suppressHydrationWarning={true}>{roleConfig.emoji}</span>
                <span className={`text-2xl font-semibold ${roleConfig.color}`} suppressHydrationWarning={true}>
                  {roleConfig.name}
                </span>
              </div>
              <p className="text-gray-700 text-lg mb-6" suppressHydrationWarning={true}>
                Your registration has been completed successfully! 
                You now have access to our comprehensive agricultural platform.
              </p>
            </div>

            {/* Dashboard Features Preview */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center mb-4">
                <Sparkles className="h-5 w-5 text-yellow-500 mr-2" />
                <h3 className="text-lg font-semibold text-gray-800">
                  Your Dashboard Features
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {roleConfig.dashboardFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-600">
                    <ArrowRight className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h4 className="font-semibold text-blue-900 mb-3">Next Steps:</h4>
              <ul className="text-left text-blue-800 space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Complete your profile setup in the dashboard</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Verify your contact details for better connectivity</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  <span>Explore features tailored for your role</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4" suppressHydrationWarning={true}>
              <Button 
                onClick={goToDashboard}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg"
                suppressHydrationWarning={true}
              >
                Go to Dashboard
                <ArrowRight className="ml-2 h-5 w-5" suppressHydrationWarning={true} />
              </Button>
              
              <Button 
                onClick={goHome}
                variant="outline"
                className="w-full py-6 text-lg border-2"
                suppressHydrationWarning={true}
              >
                <Home className="mr-2 h-5 w-5" suppressHydrationWarning={true} />
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Support Info */}
        <div className="text-center mt-6">
          <p className="text-gray-500">
            Need help getting started?{' '}
            <button className="text-green-600 hover:text-green-700 font-medium">
              Contact Support
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading success page...</p>
      </div>
    </div>}>
      <SuccessPageContent />
    </Suspense>
  );
}