"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, Eye, Navigation, ArrowLeft } from 'lucide-react';
import { useLocation } from '@/contexts/LocationContext';

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  rainfall: number;
  pressure: number;
  description: string;
  location: string;
  icon: string;
}

export default function WeatherPage() {
  const { location } = useLocation();
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const API_KEY = "75f493413c3e868e269be390b4649645";

  const fetchWeatherData = async () => {
    try {
      if (location) {
        // Use location from context
        await fetchWeatherForLocation(location.lat, location.lon);
      } else {
        // Fallback to Hyderabad if no location is set
        await fetchWeatherForLocation(17.3850, 78.4867);
      }
    } catch (error) {
      console.error("Error in weather data fetch: ", error);
      setError("Failed to fetch weather data");
      setLoading(false);
    }
  };

  const fetchWeatherForLocation = async (lat: number, lon: number) => {
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`, {
        signal: AbortSignal.timeout(10000)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      setWeatherData({
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        rainfall: data.rain ? (data.rain['1h'] || 0) : 0,
        pressure: data.main.pressure,
        description: data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1),
        location: `${data.name}, ${data.sys.country}`,
        icon: data.weather[0].icon
      });
      setLoading(false);
    } catch (error) {
      console.error("Error fetching weather data: ", error);
      // Use fallback data when API fails
      setWeatherData({
        temperature: 24,
        humidity: 65,
        windSpeed: 12,
        rainfall: 0,
        pressure: 1013,
        description: 'Mostly sunny',
        location: 'Hyderabad, IN',
        icon: '01d'
      });
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData();
    
    // Refresh weather data every 10 minutes
    const weatherTimer = setInterval(fetchWeatherData, 600000);

    return () => {
      clearInterval(weatherTimer);
    };
  }, [location]); // Re-fetch when location changes

  const getWeatherIcon = (iconCode: string) => {
    // Map OpenWeatherMap icon codes to our icons
    if (iconCode.startsWith('01')) return <Sun className="h-16 w-16 text-yellow-400" />;
    if (iconCode.startsWith('02') || iconCode.startsWith('03') || iconCode.startsWith('04')) return <Cloud className="h-16 w-16 text-gray-400" />;
    if (iconCode.startsWith('09') || iconCode.startsWith('10')) return <CloudRain className="h-16 w-16 text-blue-400" />;
    return <Sun className="h-16 w-16 text-yellow-400" />;
  };

  const getAgriculturalAdvice = (temp: number, humidity: number, rainfall: number) => {
    if (rainfall > 5) {
      return { type: 'warning', title: '⚠️ Heavy Rain Alert', message: 'Avoid field work, check drainage systems' };
    } else if (humidity > 80 && temp > 25) {
      return { type: 'warning', title: '⚠️ High Humidity', message: 'Monitor for fungal diseases in crops' };
    } else if (temp >= 20 && temp <= 30 && humidity >= 40 && humidity <= 70 && rainfall === 0) {
      return { type: 'success', title: '✓ Ideal Conditions', message: 'Perfect weather for most agricultural activities' };
    } else if (temp > 35) {
      return { type: 'warning', title: '⚠️ High Temperature', message: 'Ensure adequate irrigation for crops' };
    } else if (humidity < 30) {
      return { type: 'info', title: '💧 Low Humidity', message: 'Consider irrigation, soil may dry quickly' };
    } else {
      return { type: 'info', title: '🌱 Monitor Conditions', message: 'Keep monitoring weather for optimal farming decisions' };
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4" suppressHydrationWarning>
        <div className="text-center" suppressHydrationWarning>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4" suppressHydrationWarning></div>
          <p className="text-gray-600">Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (error || !weatherData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4" suppressHydrationWarning>
        <div className="text-center" suppressHydrationWarning>
          <p className="text-red-600 mb-4">{error || 'Failed to load weather data'}</p>
          <button 
            onClick={fetchWeatherData}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const advice = getAgriculturalAdvice(weatherData.temperature, weatherData.humidity, weatherData.rainfall);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <button 
            onClick={() => router.back()}
            className="p-2 rounded-full hover:bg-white/50 transition-colors mr-4"
          >
            <ArrowLeft className="h-6 w-6 text-gray-700" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-green-800">Weather Report</h1>
            <p className="text-gray-600">Current weather conditions for farming</p>
          </div>
        </div>

        {/* Location */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-gray-700">{weatherData.location}</h2>
          <p className="text-gray-500">{weatherData.description}</p>
        </div>

        {/* Main Weather Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-center justify-center mb-6">
            {getWeatherIcon(weatherData.icon)}
          </div>
          <div className="text-center">
            <div className="text-6xl font-bold text-gray-800 mb-2">{weatherData.temperature}°C</div>
            <div className="text-xl text-gray-600">{weatherData.description}</div>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <Droplets className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{weatherData.humidity}%</div>
            <div className="text-sm text-gray-600">Humidity</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <Wind className="h-8 w-8 text-gray-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{weatherData.windSpeed}</div>
            <div className="text-sm text-gray-600">km/h Wind</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <Thermometer className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{weatherData.pressure}</div>
            <div className="text-sm text-gray-600">hPa Pressure</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <CloudRain className="h-8 w-8 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{weatherData.rainfall}</div>
            <div className="text-sm text-gray-600">mm Rain (1h)</div>
          </div>
        </div>

        {/* Agricultural Advice */}
        <div className={`rounded-2xl shadow-lg p-6 mb-8 ${
          advice.type === 'success' ? 'bg-green-50 border border-green-200' :
          advice.type === 'warning' ? 'bg-orange-50 border border-orange-200' :
          'bg-blue-50 border border-blue-200'
        }`}>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{advice.title}</h3>
          <p className="text-gray-700">{advice.message}</p>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">More Weather Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => router.push('/weather-analytics/live-weather')}
              className="flex items-center p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
            >
              <Eye className="h-6 w-6 text-blue-600 mr-3" />
              <div className="text-left">
                <div className="font-medium text-gray-800">Live Weather Analytics</div>
                <div className="text-sm text-gray-600">Detailed weather analysis and forecasts</div>
              </div>
            </button>
            <button 
              onClick={() => router.push('/weather-analytics/rainfall-prediction')}
              className="flex items-center p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
            >
              <Navigation className="h-6 w-6 text-green-600 mr-3" />
              <div className="text-left">
                <div className="font-medium text-gray-800">Rainfall Prediction</div>
                <div className="text-sm text-gray-600">7-day rainfall forecasts</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}