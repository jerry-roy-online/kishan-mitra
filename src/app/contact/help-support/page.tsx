"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle, Clock, HelpCircle, BookOpen, Video, User, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function HelpSupportPage() {
  const supportChannels = [
    {
      icon: Phone,
      title: "Phone Support",
      description: "Speak directly with our support team",
      availability: "Available Mon-Sat, 9AM-6PM",
      contact: "+91 1800-XXX-XXX",
      action: "Call Now",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Mail,
      title: "Email Support",
      description: "Send us your detailed queries",
      availability: "Response within 24 hours",
      contact: "support@krishiseva.com",
      action: "Send Email",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: MessageCircle,
      title: "Live Chat",
      description: "Get instant help through chat",
      availability: "Available during business hours",
      contact: "Start Chat",
      action: "Start Chat",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ];

  const helpTopics = [
    {
      icon: BookOpen,
      title: "Getting Started",
      description: "Learn how to use our platform effectively",
      link: "/contact/faq#getting-started"
    },
    {
      icon: ShoppingCart,
      title: "Orders & Payments",
      description: "Help with orders, payments, and refunds",
      link: "/contact/faq#orders-payments"
    },
    {
      icon: User,
      title: "Account Management",
      description: "Manage your account settings and profile",
      link: "/contact/faq#account"
    },
    {
      icon: Video,
      title: "Video Tutorials",
      description: "Watch step-by-step video guides",
      link: "#tutorials"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50" suppressHydrationWarning={true}>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-12" suppressHydrationWarning={true}>
          <div className="flex justify-center mb-4" suppressHydrationWarning={true}>
            <div className="p-3 bg-green-100 rounded-full" suppressHydrationWarning={true}>
              <HelpCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" suppressHydrationWarning={true}>
            Help & Support
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto" suppressHydrationWarning={true}>
            We're here to help you with any questions or issues you may have. Choose your preferred support channel below.
          </p>
        </div>

        {/* Support Channels */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" suppressHydrationWarning={true}>
          {supportChannels.map((channel, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow" suppressHydrationWarning={true}>
              <CardHeader className="text-center" suppressHydrationWarning={true}>
                <div className={`p-3 ${channel.bgColor} rounded-full w-fit mx-auto mb-4`} suppressHydrationWarning={true}>
                  <channel.icon className={`w-6 h-6 ${channel.color}`} />
                </div>
                <CardTitle className="text-xl" suppressHydrationWarning={true}>{channel.title}</CardTitle>
                <CardDescription suppressHydrationWarning={true}>{channel.description}</CardDescription>
              </CardHeader>
              <CardContent className="text-center" suppressHydrationWarning={true}>
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-4" suppressHydrationWarning={true}>
                  <Clock className="w-4 h-4" />
                  <span>{channel.availability}</span>
                </div>
                <p className="font-semibold text-gray-900 mb-4" suppressHydrationWarning={true}>{channel.contact}</p>
                <Button className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" suppressHydrationWarning={true}>
                  {channel.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Help Topics */}
        <div className="mb-12" suppressHydrationWarning={true}>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8" suppressHydrationWarning={true}>
            Popular Help Topics
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" suppressHydrationWarning={true}>
            {helpTopics.map((topic, index) => (
              <Link key={index} href={topic.link} className="group" suppressHydrationWarning={true}>
                <Card className="h-full hover:shadow-lg transition-all group-hover:border-green-300" suppressHydrationWarning={true}>
                  <CardContent className="p-6 text-center" suppressHydrationWarning={true}>
                    <div className="p-3 bg-gray-100 rounded-full w-fit mx-auto mb-4 group-hover:bg-green-100 transition-colors" suppressHydrationWarning={true}>
                      <topic.icon className="w-6 h-6 text-gray-600 group-hover:text-green-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2" suppressHydrationWarning={true}>{topic.title}</h3>
                    <p className="text-sm text-gray-600" suppressHydrationWarning={true}>{topic.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center" suppressHydrationWarning={true}>
          <h2 className="text-2xl font-bold text-gray-900 mb-4" suppressHydrationWarning={true}>
            Still Need Help?
          </h2>
          <p className="text-gray-600 mb-6" suppressHydrationWarning={true}>
            If you can't find what you're looking for, you can raise a support ticket and our team will get back to you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center" suppressHydrationWarning={true}>
            <Link href="/contact/raise-ticket" suppressHydrationWarning={true}>
              <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" suppressHydrationWarning={true}>
                Raise Support Ticket
              </Button>
            </Link>
            <Link href="/contact/faq" suppressHydrationWarning={true}>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50" suppressHydrationWarning={true}>
                Browse FAQ
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}