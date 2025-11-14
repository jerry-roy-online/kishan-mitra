'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface LocationData {
  lat: number;
  lon: number;
  address?: string;
  city?: string;
  pincode?: string;
}

interface LocationContextType {
  location: LocationData | null;
  setLocation: (location: LocationData | null) => void;
  loading: boolean;
  error: string | null;
  getLocationFromPincode: (pincode: string) => Promise<void>;
  getLocationFromAddress: (address: string) => Promise<void>;
  getLiveLocation: () => Promise<void>;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};

interface LocationProviderProps {
  children: ReactNode;
}

export const LocationProvider: React.FC<LocationProviderProps> = ({ children }) => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load saved location from localStorage on mount
  useEffect(() => {
    const savedLocation = localStorage.getItem('userLocation');
    if (savedLocation) {
      try {
        const parsedLocation = JSON.parse(savedLocation);
        setLocation(parsedLocation);
      } catch (error) {
        console.error('Error parsing saved location:', error);
      }
    }
  }, []);

  // Save location to localStorage whenever it changes
  useEffect(() => {
    if (location) {
      localStorage.setItem('userLocation', JSON.stringify(location));
    }
  }, [location]);

  const getLiveLocation = async () => {
    setLoading(true);
    setError(null);

    return new Promise<void>((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            
            try {
              // Get address from coordinates using reverse geocoding
              const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=75f493413c3e868e269be390b4649645`);
              const data = await response.json();
              
              const newLocation: LocationData = {
                lat: latitude,
                lon: longitude,
                city: data.name,
                address: `${data.name}, ${data.sys.country}`
              };
              
              setLocation(newLocation);
              setLoading(false);
              resolve();
            } catch (error) {
              console.error('Error fetching location data:', error);
              // Fallback to coordinates only
              const newLocation: LocationData = {
                lat: latitude,
                lon: longitude,
                address: 'Current Location'
              };
              setLocation(newLocation);
              setLoading(false);
              resolve();
            }
          },
          (error) => {
            console.log('Geolocation error:', error);
            setError('Unable to get your location. Please check your browser permissions.');
            setLoading(false);
            reject(error);
          },
          {
            timeout: 10000,
            enableHighAccuracy: false,
            maximumAge: 300000
          }
        );
      } else {
        setError('Geolocation is not supported by this browser.');
        setLoading(false);
        reject(new Error('Geolocation not supported'));
      }
    });
  };

  const getLocationFromPincode = async (pincode: string) => {
    setLoading(true);
    setError(null);

    try {
      // Using a free geocoding API to get coordinates from pincode
      // Note: In production, you might want to use a more reliable service
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${pincode},IN&appid=75f493413c3e868e269be390b4649645`);
      
      if (!response.ok) {
        throw new Error('Location not found for this pincode');
      }
      
      const data = await response.json();
      
      const newLocation: LocationData = {
        lat: data.coord.lat,
        lon: data.coord.lon,
        city: data.name,
        pincode: pincode,
        address: `${data.name}, ${pincode}`
      };
      
      setLocation(newLocation);
    } catch (error) {
      console.error('Error fetching location from pincode:', error);
      setError('Unable to find location for this pincode. Please try another one.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getLocationFromAddress = async (address: string) => {
    setLoading(true);
    setError(null);

    try {
      // Using OpenWeatherMap API to get coordinates from address
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${address},IN&appid=75f493413c3e868e269be390b4649645`);
      
      if (!response.ok) {
        throw new Error('Location not found for this address');
      }
      
      const data = await response.json();
      
      const newLocation: LocationData = {
        lat: data.coord.lat,
        lon: data.coord.lon,
        city: data.name,
        address: address
      };
      
      setLocation(newLocation);
    } catch (error) {
      console.error('Error fetching location from address:', error);
      setError('Unable to find location for this address. Please try a different one.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value: LocationContextType = {
    location,
    setLocation,
    loading,
    error,
    getLocationFromPincode,
    getLocationFromAddress,
    getLiveLocation
  };

  return (
    <LocationContext.Provider value={value}>
      {children}
    </LocationContext.Provider>
  );
};