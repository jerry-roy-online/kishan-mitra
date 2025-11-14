'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, TrendingUp, Cloud, AlertCircle, CheckCircle, Info, X, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

interface Notification {
  id: string;
  type: 'mandi' | 'weather' | 'scheme' | 'general';
  title: string;
  message: string;
  time: string;
  read: boolean;
  icon: string;
  color: string;
}

export default function NotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    // Simulate loading notifications
    setTimeout(() => {
      const mockNotifications: Notification[] = [
        {
          id: '1',
          type: 'mandi',
          title: 'New Mandi Prices Updated',
          message: 'Wheat prices increased by ₹50/quintal in your local mandi. Current price: ₹2,150/quintal',
          time: '2 hours ago',
          read: false,
          icon: '🔔',
          color: 'blue'
        },
        {
          id: '2',
          type: 'weather',
          title: 'Weather Alert',
          message: 'Heavy rain expected in your area tomorrow. Secure your crops and equipment.',
          time: '4 hours ago',
          read: false,
          icon: '🌧️',
          color: 'green'
        },
        {
          id: '3',
          type: 'scheme',
          title: 'New Scheme Available',
          message: 'PM-KISAN scheme registration is now open. Apply before March 31st to get benefits.',
          time: '1 day ago',
          read: true,
          icon: '📋',
          color: 'orange'
        },
        {
          id: '4',
          type: 'general',
          title: 'Market Update',
          message: 'Cotton prices showing upward trend. Good time to sell your produce.',
          time: '1 day ago',
          read: true,
          icon: '📈',
          color: 'purple'
        },
        {
          id: '5',
          type: 'mandi',
          title: 'Mandi Rate Alert',
          message: 'Rice prices dropped by ₹30/quintal. Consider holding your stock for better rates.',
          time: '2 days ago',
          read: true,
          icon: '🌾',
          color: 'blue'
        },
        {
          id: '6',
          type: 'weather',
          title: 'Season Update',
          message: 'Ideal weather conditions for wheat sowing in your region. Start preparations.',
          time: '3 days ago',
          read: true,
          icon: '☀️',
          color: 'yellow'
        }
      ];
      setNotifications(mockNotifications);
      setLoading(false);
    }, 1000);
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIconComponent = (type: string, color: string) => {
    const iconMap = {
      mandi: <TrendingUp className={`w-5 h-5 text-${color}-500`} />,
      weather: <Cloud className={`w-5 h-5 text-${color}-500`} />,
      scheme: <Info className={`w-5 h-5 text-${color}-500`} />,
      general: <Bell className={`w-5 h-5 text-${color}-500`} />
    };
    return iconMap[type as keyof typeof iconMap] || <Bell className={`w-5 h-5 text-${color}-500`} />;
  };

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" onClick={() => router.back()}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
            </div>
          </div>
        </div>
        <div className="p-4 space-y-4">
          {[1, 2, 3].map(i => (
            <Card key={i} className="p-4 animate-pulse">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="sm" onClick={() => router.back()}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">Notifications</h1>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount}
              </Badge>
            )}
          </div>
          
          {notifications.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={markAllAsRead}
                className="text-sm text-gray-600"
              >
                Mark all read
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAll}
                className="text-sm text-red-600"
              >
                Clear all
              </Button>
            </div>
          )}
        </div>
        
        {/* Filter Tabs */}
        <div className="flex border-t border-gray-200">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              filter === 'unread'
                ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="p-4">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
            </h3>
            <p className="text-gray-600">
              {filter === 'unread' 
                ? 'You\'re all caught up! Check back later for new updates.'
                : 'You don\'t have any notifications yet. Important updates will appear here.'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredNotifications.map((notification) => (
              <Card
                key={notification.id}
                className={`p-4 transition-all hover:shadow-md cursor-pointer ${
                  !notification.read ? 'bg-white border-l-4 border-l-green-500' : 'bg-white'
                }`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    !notification.read ? 'bg-green-100' : 'bg-gray-100'
                  }`}>
                    <span className="text-lg">{notification.icon}</span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className={`font-medium text-sm mb-1 ${
                          !notification.read ? 'text-gray-900' : 'text-gray-700'
                        }`}>
                          {notification.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-2 leading-relaxed">
                          {notification.message}
                        </p>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500">
                            {notification.time}
                          </span>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          )}
                        </div>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        className="p-1 h-6 w-6 text-gray-400 hover:text-gray-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Add dismiss functionality here
                        }}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}