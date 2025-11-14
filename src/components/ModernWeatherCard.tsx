"use client";

import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';

// NOTE: I'm replacing DynamicWeatherIcon with a static SVG to match the screenshot.
// import DynamicWeatherIcon from './DynamicWeatherIcon';

// Simple inline SVG for the weather icon to match the user's design
const WeatherIcon = () => (
  <div className="relative w-12 h-12">
    {/* Sun */}
    <div className="absolute top-0.5 right-0.5 w-5 h-5 bg-yellow-400 rounded-full" />
    {/* Cloud */}
    <div className="absolute bottom-0.5 left-0.5 w-10 h-6 bg-white rounded-full shadow-sm" />
    <div className="absolute bottom-0 left-4 w-8 h-5 bg-gray-50 rounded-full" />
  </div>
);


// Modern, 2-column weather card inspired by the user-provided design
const ModernWeatherCard = () => {
  // State for weather data with initial values from the screenshot
  const [weather, setWeather] = useState({
    temperature: 24,
    high: 32,
    low: 18,
    location: 'New York',
    description: 'Mostly Sunny',
  });
  const [loading, setLoading] = useState(true);

  const API_KEY = "75f493413c3e868e269be390b4649645";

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
        
        setWeather({
          temperature: Math.round(data.main.temp),
          high: Math.round(data.main.temp_max),
          low: Math.round(data.main.temp_min),
          location: `${data.name}, ${data.sys.country}`,
          description: data.weather[0].description
        });
        setLoading(false);
      } catch (error) {
        console.error("Error fetching weather data: ", error);
        // Use fallback data when API fails
        setWeather({
          temperature: 24,
          high: 32,
          low: 18,
          location: 'Hyderabad, IN',
          description: 'Mostly sunny'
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
    
    // Refresh weather data every 10 minutes
    const weatherTimer = setInterval(fetchWeatherData, 600000);

    return () => {
      clearInterval(weatherTimer);
    };
  }, []);

  return (
    <div className="w-full max-w-sm mx-auto bg-transparent rounded-2xl p-0 min-h-[15vh]" suppressHydrationWarning>
      <div className="grid grid-cols-2 items-center gap-2 h-full">
        {/* Left Column: Temperature Info */}
        <div className="flex items-center justify-center border-r border-gray-200 pr-2 sm:pr-3 h-full">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800 tracking-tighter">
              {weather.temperature}
              <span className="text-xl font-light text-gray-600 align-top">°C</span>
            </div>
            <div className="mt-0.5 text-xs text-gray-400 font-light">
              <span>H {weather.high}°</span>
              <span className="ml-2">L {weather.low}°</span>
            </div>
          </div>
        </div>

        {/* Right Column: Weather Icon, Location, Description */}
        <div className="flex items-center gap-2 h-full">
          <div className="w-10 h-10">
            <WeatherIcon />
          </div>
          <div className="flex-grow">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-gray-700" />
              <span className="text-xs font-semibold text-gray-800">{weather.location}</span>
            </div>
            <div className="mt-0.5 text-xs font-bold text-yellow-500">{weather.description}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModernWeatherCard;