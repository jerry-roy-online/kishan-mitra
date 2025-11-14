"use client";

import React, { useEffect, useState } from 'react';
import { MapPin, Wind, Droplets, CloudRain, Gauge, Sunrise, Sunset } from 'lucide-react';
import DynamicWeatherIcon from './DynamicWeatherIcon';

const WeatherCard = () => {
  const [currentWeather, setCurrentWeather] = useState({
    condition: 'partly-cloudy' as 'sunny' | 'cloudy' | 'rainy' | 'night' | 'partly-cloudy',
    temperature: 17,
    humidity: 40,
    precipitation: 5.1,
    pressure: 450,
    windSpeed: 23,
    highTemp: 23,
    lowTemp: 14,
    sunrise: '5:25 am',
    sunset: '8:04 pm',
    location: 'Hyderabad, India'
  });

  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeString, setTimeString] = useState('');
  const [loading, setLoading] = useState(true);

  const API_KEY = "75f493413c3e868e269be390b4649645";

  const getWeatherCondition = (weatherMain: string, hour: number): 'sunny' | 'cloudy' | 'rainy' | 'night' | 'partly-cloudy' => {
    if (hour < 6 || hour >= 20) return 'night';
    
    switch (weatherMain.toLowerCase()) {
      case 'clear': return 'sunny';
      case 'clouds': return 'cloudy';
      case 'rain':
      case 'drizzle':
      case 'thunderstorm': return 'rainy';
      case 'snow': return 'cloudy';
      case 'mist':
      case 'fog':
      case 'haze': return 'partly-cloudy';
      default: return 'partly-cloudy';
    }
  };

  const fetchWeatherData = async () => {
    const fetchWeatherForLocation = async (lat: number, lon: number) => {
      try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`, {
          signal: AbortSignal.timeout(10000)
        });
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        const now = new Date();
        const hour = now.getHours();
        
        setCurrentWeather({
          condition: getWeatherCondition(data.weather[0].main, hour),
          temperature: Math.round(data.main.temp),
          humidity: data.main.humidity,
          precipitation: data.rain ? (data.rain['1h'] || 0) : 0,
          pressure: data.main.pressure,
          windSpeed: Math.round(data.wind.speed),
          highTemp: Math.round(data.main.temp_max),
          lowTemp: Math.round(data.main.temp_min),
          sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
          sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
          location: `${data.name}, ${data.sys.country}`
        });
        setLoading(false);
      } catch (error) {
        console.error("Error fetching weather data: ", error);
        // Use fallback data when API fails
        const now = new Date();
        const hour = now.getHours();
        
        setCurrentWeather({
          condition: getWeatherCondition('Clear', hour),
          temperature: 24,
          humidity: 65,
          precipitation: 0,
          pressure: 1013,
          windSpeed: 5,
          highTemp: 32,
          lowTemp: 18,
          sunrise: '6:30 AM',
          sunset: '6:30 PM',
          location: 'Hyderabad, IN'
        });
        setLoading(false);
      }
    };

    // Try to get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await fetchWeatherForLocation(latitude, longitude);
        },
        async (error) => {
          // Silently handle geolocation errors - this is expected in many cases
          console.log("Geolocation unavailable, using fallback location");
          // Fallback to Hyderabad, India coordinates
          await fetchWeatherForLocation(17.3850, 78.4867);
        },
        {
          timeout: 10000,
          enableHighAccuracy: false,
          maximumAge: 300000 // 5 minutes cache
        }
      );
    } else {
      console.error("Geolocation is not supported by this browser.");
      // Fallback to Hyderabad, India coordinates
      await fetchWeatherForLocation(17.3850, 78.4867);
    }
  };

  useEffect(() => {
    fetchWeatherData();
    
    // Update time string
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now);
      setTimeString(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }));
    };

    updateTime();
    const timeTimer = setInterval(updateTime, 1000);

    // Refresh weather data every 10 minutes
    const weatherTimer = setInterval(fetchWeatherData, 600000);

    return () => {
      clearInterval(timeTimer);
      clearInterval(weatherTimer);
    };
  }, []);

  return (
    <div className="w-full max-w-[280px] mx-auto bg-white rounded-[16px] shadow-lg p-3 lg:hidden">
      
      {/* 1. Top Section - Location + Weather Icon + Time */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-3 h-3 text-[#1A1A1A]" />
          <span className="text-[13px] font-semibold text-[#1A1A1A]">{loading ? 'Loading...' : currentWeather.location}</span>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Current Time */}
          <div className="text-[10px] text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {timeString}
          </div>
          
          {/* Dynamic Weather Icon */}
          <DynamicWeatherIcon weatherCondition={currentWeather.condition} size="medium" />
        </div>
      </div>

      {/* 2. Temperature Section */}
      <div className="flex items-center justify-center mb-3">
        <div className="text-[28px] font-bold text-[#1A1A1A]">+{currentWeather.temperature}°</div>
        <div className="ml-2 text-xs text-[#777]">
          <div>H: {currentWeather.highTemp}°C</div>
          <div>L: {currentWeather.lowTemp}°C</div>
        </div>
      </div>

      {/* 3. Weather Metrics - 4 Columns */}
      <div className="grid grid-cols-4 gap-2 mb-3">
        <div className="text-center">
          <div className="text-[10px] text-[#777777]">Humidity</div>
          <div className="text-[11px] font-semibold">{currentWeather.humidity}%</div>
        </div>
        <div className="text-center">
          <div className="text-[10px] text-[#777777]">Precip.</div>
          <div className="text-[11px] font-semibold">{currentWeather.precipitation}ml</div>
        </div>
        <div className="text-center">
          <div className="text-[10px] text-[#777777]">Pressure</div>
          <div className="text-[11px] font-semibold">{currentWeather.pressure} hPa</div>
        </div>
        <div className="text-center">
          <div className="text-[10px] text-[#777777]">Wind</div>
          <div className="text-[11px] font-semibold">{currentWeather.windSpeed} m/s</div>
        </div>
      </div>

      {/* 4. Sunrise & Sunset Section */}
      <div className="flex items-center justify-between">
        <div className="text-center">
          <div className="text-[11px] font-semibold text-[#1A1A1A]">{currentWeather.sunrise}</div>
          <div className="text-[9px] text-[#777777]">Sunrise</div>
        </div>
        
        <div className="flex-1 mx-2 relative">
          <svg width="60" height="24" viewBox="0 0 60 24" className="w-10 h-4">
            <path d="M 5 20 Q 30 2 55 20" stroke="#E5E5E5" strokeWidth="1.5" strokeDasharray="3 1" fill="none"/>
            <circle cx="30" cy="12" r="2.5" fill="#FFD966"/>
          </svg>
        </div>
        
        <div className="text-center">
          <div className="text-[11px] font-semibold text-[#1A1A1A]">{currentWeather.sunset}</div>
          <div className="text-[9px] text-[#777777]">Sunset</div>
        </div>
      </div>


    </div>
  );
};

export default WeatherCard;