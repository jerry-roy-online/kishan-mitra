import React, { useEffect, useState } from 'react';

interface DynamicWeatherIconProps {
  weatherCondition?: 'sunny' | 'cloudy' | 'rainy' | 'night' | 'partly-cloudy';
  size?: 'small' | 'medium' | 'large';
}

const DynamicWeatherIcon: React.FC<DynamicWeatherIconProps> = ({ 
  weatherCondition = 'partly-cloudy', 
  size = 'medium' 
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isNight, setIsNight] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      const hour = now.getHours();
      setIsNight(hour < 6 || hour >= 18); // 6 PM to 6 AM is night
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-6 h-6'
  };

  const getWeatherIcon = () => {
    // Determine actual weather condition based on time if not specified
    let actualCondition = weatherCondition;
    
    // Auto-detect weather condition based on time if default
    if (weatherCondition === 'partly-cloudy') {
      if (isNight) {
        actualCondition = 'night';
      } else if (currentTime.getHours() >= 6 && currentTime.getHours() < 10) {
        actualCondition = 'sunny';
      } else if (currentTime.getHours() >= 14 && currentTime.getHours() < 18) {
        actualCondition = Math.random() > 0.5 ? 'cloudy' : 'partly-cloudy';
      } else if (currentTime.getHours() >= 18 && currentTime.getHours() < 20) {
        actualCondition = Math.random() > 0.7 ? 'rainy' : 'partly-cloudy';
      }
    }

    switch (actualCondition) {
      case 'sunny':
        return (
          <div className={`${sizeClasses[size]} relative`}>
            {/* Sun with animated rays */}
            <div className="absolute inset-0 bg-yellow-300 rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
            <div className="absolute inset-0.5 bg-yellow-400 rounded-full animate-pulse" style={{ animationDuration: '2s', animationDelay: '0.5s' }} />
            <div className="absolute inset-1 bg-yellow-200 rounded-full" />
            {/* Animated sun rays */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-1.5 bg-yellow-400 rounded-full animate-ping"
                style={{
                  top: '-3px',
                  left: '50%',
                  transformOrigin: '50% 100%',
                  transform: `translateX(-50%) rotate(${i * 45}deg)`,
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: '2s'
                }}
              />
            ))}
          </div>
        );

      case 'cloudy':
        return (
          <div className={`${sizeClasses[size]} relative`}>
            {/* Animated cloud */}
            <div className="absolute inset-0 bg-gray-300 rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
            <div className="absolute inset-0.5 bg-gray-200 rounded-full" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gray-300 rounded-full animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
        );

      case 'rainy':
        return (
          <div className={`${sizeClasses[size]} relative`}>
            {/* Dark cloud */}
            <div className="absolute inset-0 bg-gray-600 rounded-full animate-pulse" style={{ animationDuration: '2s' }} />
            <div className="absolute inset-0.5 bg-gray-500 rounded-full" />
            <div className="absolute inset-1 bg-gray-400 rounded-full" />
            {/* Animated rain drops */}
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-2 bg-blue-500 rounded-full animate-bounce"
                style={{
                  bottom: '-6px',
                  left: `${15 + i * 25}%`,
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: '1.2s',
                  animationIterationCount: 'infinite'
                }}
              />
            ))}
            {/* Lightning effect occasionally */}
            {Math.random() > 0.8 && (
              <div className="absolute inset-0 bg-yellow-200 rounded-full animate-ping" style={{ animationDuration: '0.5s' }} />
            )}
          </div>
        );

      case 'night':
        return (
          <div className={`${sizeClasses[size]} relative`}>
            {/* Moon with craters */}
            <div className="absolute inset-0 bg-yellow-50 rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="absolute inset-0.5 bg-yellow-100 rounded-full" />
            {/* Moon craters */}
            <div className="absolute top-1 left-1 w-1 h-1 bg-yellow-200 rounded-full opacity-50" />
            <div className="absolute bottom-1 right-1 w-0.5 h-0.5 bg-yellow-200 rounded-full opacity-30" />
            {/* Twinkling stars */}
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-0.5 bg-white rounded-full animate-ping"
                style={{
                  top: `${5 + i * 12}%`,
                  right: `${5 + i * 18}%`,
                  animationDelay: `${i * 0.7}s`,
                  animationDuration: `${2 + i * 0.5}s`
                }}
              />
            ))}
            {/* Shooting star occasionally */}
            {Math.random() > 0.9 && (
              <div 
                className="absolute w-2 h-0.5 bg-white rounded-full animate-ping"
                style={{
                  top: '20%',
                  right: '10%',
                  transform: 'rotate(45deg)',
                  animationDuration: '1s'
                }}
              />
            )}
          </div>
        );

      case 'partly-cloudy':
      default:
        return (
          <div className={`${sizeClasses[size]} relative`}>
            {/* Sun behind cloud */}
            <div className="absolute inset-0 bg-yellow-200 rounded-full animate-pulse" style={{ animationDuration: '5s' }} />
            <div className="absolute inset-0.5 bg-yellow-100 rounded-full" />
            {/* Cloud overlay */}
            <div className="absolute -bottom-1 -right-1 w-4 h-3 bg-gray-200 rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-2 bg-gray-100 rounded-full" />
          </div>
        );
    }
  };

  return (
    <div className="relative">
      {getWeatherIcon()}
      {/* Time indicator */}
      <div className="absolute -bottom-1 -right-1 text-[8px] text-gray-500 bg-white rounded-full px-1 py-0.5 shadow-sm">
        {isNight ? '🌙' : '☀️'}
      </div>
    </div>
  );
};

export default DynamicWeatherIcon;