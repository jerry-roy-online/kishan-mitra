'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronDown, Phone, Bell, Cloud, TrendingUp, Search, Headphones, Mail, UserCircle, Play, MapPin, Globe, User, Mic, MicOff, Crosshair } from 'lucide-react';
import CartIcon from '@/components/CartIcon';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useLocation } from '@/contexts/LocationContext';

const searchSuggestions = [
  'Crop prices today',
  'Weather forecast',
  'Farm equipment',
  'Fertilizer rates',
  'Mandi bhav',
  'Agriculture news',
  'Crop advisory',
  'Soil testing'
];

export default function TopHeader() {
  const router = useRouter();
  const { location, loading, error, getLocationFromPincode, getLocationFromAddress, getLiveLocation } = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications] = useState(3);
  const [pincode, setPincode] = useState('');
  const [address, setAddress] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLanguage, setShowLanguage] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [languageSearch, setLanguageSearch] = useState('');
  const [placeholder, setPlaceholder] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('John'); // Mock user name
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);

  const handleLiveLocation = async () => {
    try {
      await getLiveLocation();
    } catch (error) {
      console.error('Error getting live location:', error);
    }
  };

  const handlePincodeSubmit = async () => {
    if (pincode.trim() && pincode.length === 6) {
      try {
        await getLocationFromPincode(pincode);
      } catch (error) {
        console.error('Error getting location from pincode:', error);
      }
    }
  };

  const handleAddressSubmit = async () => {
    if (address.trim()) {
      try {
        await getLocationFromAddress(address);
      } catch (error) {
        console.error('Error getting location from address:', error);
      }
    }
  };

  useEffect(() => {
    setPlaceholder(searchSuggestions[Math.floor(Math.random() * searchSuggestions.length)]);
  }, []);

  const handleVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search is not supported in your browser');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSearchQuery(transcript);
      setIsListening(false);
      // Perform search with voice input
      handleSearch(transcript);
    };

    recognition.onerror = (event: any) => {
      console.error('Voice recognition error:', event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleSearch = (query?: string) => {
    const searchTerm = query || searchQuery;
    if (searchTerm.trim()) {
      // Navigate to search results page with the search query
      router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      // Clear search query after navigation
      setSearchQuery('');
      setShowSuggestions(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (value.trim()) {
      const filtered = searchSuggestions.filter(suggestion =>
        suggestion.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredSuggestions(filtered.slice(0, 5));
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    handleSearch(suggestion);
  };

  return (
    <div className="bg-white text-gray-800 py-3 border-b border-gray-200 shadow-sm" suppressHydrationWarning={true}>
      {/* Desktop Layout (lg and above) */}
      <div className="hidden lg:block" suppressHydrationWarning={true}>
        <div className="container mx-auto flex items-center justify-between" suppressHydrationWarning={true}>
          {/* Left Section - Logo, Pincode, and Search */}
          <div className="flex items-center space-x-4 flex-1" suppressHydrationWarning={true}>
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => router.push('/')} suppressHydrationWarning={true}>
              <div className="bg-green-600 text-white rounded-lg p-2 font-bold text-lg" suppressHydrationWarning={true}>
                K
              </div>
              <span className="font-bold text-green-700 text-lg hidden sm:inline">KrishiSeva</span>
            </div>

            {/* Pincode Area */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">{location?.address || location?.city || location?.pincode || 'Enter your pin'}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-64 p-4">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Enter Pincode</label>
                    <Input
                      type="text"
                      placeholder="Enter 6-digit pincode"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full pl-3 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                      maxLength={6}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Or Enter Address</label>
                    <Input
                      type="text"
                      placeholder="Enter city/village name"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full pl-3 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                  {error && (
                    <div className="text-red-600 text-xs">{error}</div>
                  )}
                  {location && (
                    <div className="text-green-600 text-xs">
                      Current: {location.address || location.city || 'Location Set'}
                    </div>
                  )}
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={handlePincodeSubmit}
                    disabled={loading || !pincode.trim() || pincode.length !== 6}
                  >
                    {loading ? 'Setting...' : 'Set Location'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={handleAddressSubmit}
                    disabled={loading || !address.trim()}
                  >
                    Set Address
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={handleLiveLocation}
                    disabled={loading}
                  >
                    <Crosshair className="h-4 w-4 mr-2" />
                    Take Live Location
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Search Bar */}
            <div className="flex-1 max-w-lg relative" suppressHydrationWarning={true}>
              <div className="relative flex items-center" suppressHydrationWarning={true}>
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10" />
                <Input
                  type="text"
                  placeholder={placeholder}
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  onKeyPress={handleKeyPress}
                  onFocus={() => searchQuery && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  className="w-full pl-10 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button
                  onClick={() => handleSearch()}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm font-medium transition-colors"
                >
                  Search
                </button>
              </div>
              
              {/* Search Suggestions Dropdown */}
              {showSuggestions && filteredSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[100]">
                  {filteredSuggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left px-4 py-2 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg flex items-center gap-2"
                    >
                      <Search className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">{suggestion}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2" suppressHydrationWarning={true}>
            {/* Videos Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100">
                  <Play className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Videos</span>
                  <ChevronDown className="h-3 w-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/training-videos/short-videos" className="w-full cursor-pointer">
                    Short Videos
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/training-videos/long-videos" className="w-full cursor-pointer">
                    Long Videos
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/training-videos/farming-tutorials" className="w-full cursor-pointer">
                    Farming Tutorials
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/training-videos/expert-classes" className="w-full cursor-pointer">
                    Expert Classes
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Language Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100">
                  <Globe className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">{selectedLanguage}</span>
                  <ChevronDown className="h-3 w-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 p-0">
                <div className="p-3 border-b">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      type="text"
                      placeholder="Search language..."
                      value={languageSearch}
                      onChange={(e) => setLanguageSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {['Hindi', 'English', 'Bengali', 'Telugu', 'Marathi', 'Tamil', 'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Odia', 'Assamese', 'Urdu', 'Bhojpuri', 'Rajasthani']
                    .filter(lang => lang.toLowerCase().includes(languageSearch.toLowerCase()))
                    .slice(0, 4)
                    .map((language) => (
                      <DropdownMenuItem
                        key={language}
                        onClick={() => {
                          setSelectedLanguage(language);
                          setLanguageSearch('');
                        }}
                        className="p-3 cursor-pointer hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">{language}</span>
                          {selectedLanguage === language && (
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          )}
                        </div>
                      </DropdownMenuItem>
                    ))
                  }
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Support Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100">
                  <Headphones className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Support</span>
                  <ChevronDown className="h-3 w-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-72 p-0">
                <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-t-lg">
                  <h3 className="font-semibold text-lg flex items-center">
                    <Headphones className="h-5 w-5 mr-2" />
                    Need Help?
                  </h3>
                  <p className="text-sm text-green-100 mt-1">We're here to assist you 24/7</p>
                </div>
                
                <div className="p-2">
                  <DropdownMenuItem className="flex items-start p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                    <div className="bg-blue-100 p-2 rounded-full mr-3">
                      <Phone className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">General Helpline</div>
                      <div className="text-sm text-gray-600">1800-XXX-XXXX</div>
                      <div className="text-xs text-green-600 mt-1">Available 24/7</div>
                    </div>
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem className="flex items-start p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                    <div className="bg-green-100 p-2 rounded-full mr-3">
                      <UserCircle className="h-4 w-4 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">Agriculture Doctor</div>
                      <div className="text-sm text-gray-600">1800-DOC-HELP</div>
                      <div className="text-xs text-green-600 mt-1">Mon-Sat: 8AM-8PM</div>
                    </div>
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem className="flex items-start p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
                    <div className="bg-purple-100 p-2 rounded-full mr-3">
                      <Mail className="h-4 w-4 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 mb-1">Email Support</div>
                      <div className="text-sm text-gray-600">support@krishiseva.com</div>
                      <div className="text-xs text-green-600 mt-1">Response within 2 hours</div>
                    </div>
                  </DropdownMenuItem>
                </div>
                
                <div className="p-3 border-t bg-gray-50 rounded-b-lg">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full text-sm border-green-500 text-green-600 hover:bg-green-50"
                    onClick={() => router.push('/help')}
                  >
                    Visit Help Center
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Mandi Prices */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 hover:bg-gray-100"
              onClick={() => router.push('/marketplace')}
            >
              <TrendingUp className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Mandi Prices</span>
            </Button>

            {/* Weather Report */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-gray-700 hover:bg-gray-100"
              onClick={() => router.push('/weather')}
            >
              <Cloud className="h-4 w-4 mr-1" />
              <span className="hidden sm:inline">Weather</span>
            </Button>

            {/* Notifications - Desktop */}
            <DropdownMenu open={showNotifications} onOpenChange={setShowNotifications}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100 relative">
                  <Bell className="h-4 w-4" />
                  {notifications > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500">
                      {notifications}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="p-4 border-b">
                  <h3 className="font-semibold text-gray-900">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <div className="p-3 flex flex-col items-start hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="font-medium text-sm">New Mandi Prices Updated</span>
                    </div>
                    <span className="text-xs text-gray-600">Wheat prices increased by ₹50/quintal</span>
                    <span className="text-xs text-gray-400 mt-1">2 hours ago</span>
                  </div>
                  <div className="p-3 flex flex-col items-start hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="font-medium text-sm">Weather Alert</span>
                    </div>
                    <span className="text-xs text-gray-600">Rain expected in your area tomorrow</span>
                    <span className="text-xs text-gray-400 mt-1">4 hours ago</span>
                  </div>
                  <div className="p-3 flex flex-col items-start hover:bg-gray-50 cursor-pointer">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="font-medium text-sm">New Scheme Available</span>
                    </div>
                    <span className="text-xs text-gray-600">PM-KISAN scheme registration open</span>
                    <span className="text-xs text-gray-400 mt-1">1 day ago</span>
                  </div>
                </div>
                <div className="p-2 border-t">
                  <Button variant="ghost" size="sm" className="w-full text-sm" onClick={() => router.push('/notifications')}>
                    View All Notifications
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Cart Icon - Desktop */}
            <CartIcon />
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Layout (lg and below) */}
      <div className="lg:hidden pt-0" suppressHydrationWarning={true}>
        <div className="flex items-center justify-between mb-4 px-4" suppressHydrationWarning={true}>
          {/* Left Side - Avatar and Welcome */}
          <div className="flex items-center space-x-3" suppressHydrationWarning={true}>
            <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center" suppressHydrationWarning={true}>
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="text-sm" suppressHydrationWarning={true}>
              <div className="text-gray-600" suppressHydrationWarning={true}>Hello</div>
              <div className="font-medium text-gray-900" suppressHydrationWarning={true}>
                {isLoggedIn ? userName : 'Welcome back'}
              </div>
            </div>
          </div>

          {/* Right Side - Icons */}
          <div className="flex items-center gap-2" suppressHydrationWarning={true}>

            {/* Location Icon */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="p-1 hover:bg-gray-100">
                  <MapPin className="w-6 h-6" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 p-4">
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Enter Pincode</label>
                    <Input
                      type="text"
                      placeholder="Enter 6-digit pincode"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full pl-3 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                      maxLength={6}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Or Enter Address</label>
                    <Input
                      type="text"
                      placeholder="Enter city/village name"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full pl-3 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                    />
                  </div>
                  {error && (
                    <div className="text-red-600 text-xs">{error}</div>
                  )}
                  {location && (
                    <div className="text-green-600 text-xs">
                      Current: {location.address || location.city || 'Location Set'}
                    </div>
                  )}
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={handlePincodeSubmit}
                    disabled={loading || !pincode.trim() || pincode.length !== 6}
                  >
                    {loading ? 'Setting...' : 'Set Location'}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={handleAddressSubmit}
                    disabled={loading || !address.trim()}
                  >
                    Set Address
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={handleLiveLocation}
                    disabled={loading}
                  >
                    <Crosshair className="h-4 w-4 mr-2" />
                    Take Live Location
                  </Button>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Weather Report */}
            <Button 
              variant="ghost" 
              className="p-1 hover:bg-gray-100"
              onClick={() => router.push('/weather')}
            >
              <Cloud className="w-6 h-6" />
            </Button>

            {/* Notifications - Mobile/Tablet */}
            <Button 
              variant="ghost" 
              className="p-1 hover:bg-gray-100 relative"
              onClick={() => router.push('/notifications')}
            >
              <Bell className="w-6 h-6" />
              {notifications > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500">
                  {notifications}
                </Badge>
              )}
            </Button>

            {/* Cart Button - Mobile/Tablet */}
            <CartIcon mobile={true} />
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="w-full px-4 relative" suppressHydrationWarning={true}>
          <div className="relative" suppressHydrationWarning={true}>
            <div className="flex items-center bg-white rounded-lg border border-gray-200 shadow-sm" suppressHydrationWarning={true}>
              <Search className="ml-3 text-gray-400 w-4 h-4" />
              <Input
                type="text"
                placeholder="Search crops, mandi, news..."
                value={searchQuery}
                onChange={handleSearchInputChange}
                onKeyPress={handleKeyPress}
                onFocus={() => searchQuery && setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="flex-1 border-0 shadow-none focus:ring-0 px-2 py-2 text-sm"
              />
              <button
                onClick={handleVoiceSearch}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-r-lg transition-colors"
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>
          </div>
          
          {/* Mobile Search Suggestions Dropdown */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-[100] mx-4">
              {filteredSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg flex items-center gap-2"
                >
                  <Search className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Desktop Layout - REMOVED - Now only tablet and mobile layouts are available */}
    </div>
  );
}