'use client';

import { useState } from 'react';
import { Label } from './label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

interface WorkingHoursProps {
  id?: string;
  value?: string;
  onChange: (hours: string) => void;
  label?: string;
  required?: boolean;
}

export function WorkingHours({ id, value, onChange, label = "Working Hours", required = false }: WorkingHoursProps) {
  const [is24Hours, setIs24Hours] = useState(value === '24 Hours');
  const [openingTime, setOpeningTime] = useState('09:00');
  const [closingTime, setClosingTime] = useState('18:00');
  const [openingPeriod, setOpeningPeriod] = useState('AM');
  const [closingPeriod, setClosingPeriod] = useState('PM');

  const generateTimeOptions = () => {
    const options = [];
    for (let hour = 1; hour <= 12; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        options.push(time);
      }
    }
    return options;
  };

  const handle24HourChange = (value: string) => {
    const is24h = value === '24 Hours';
    setIs24Hours(is24h);
    
    if (is24h) {
      onChange('24 Hours');
    } else {
      updateWorkingHours(openingTime, closingTime, openingPeriod, closingPeriod);
    }
  };

  const updateWorkingHours = (open: string, close: string, openPeriod: string, closePeriod: string) => {
    const hours = `${open} ${openPeriod} - ${close} ${closePeriod}`;
    onChange(hours);
  };

  const handleTimeChange = (type: 'opening' | 'closing', time: string) => {
    if (type === 'opening') {
      setOpeningTime(time);
      updateWorkingHours(time, closingTime, openingPeriod, closingPeriod);
    } else {
      setClosingTime(time);
      updateWorkingHours(openingTime, time, openingPeriod, closingPeriod);
    }
  };

  const handlePeriodChange = (type: 'opening' | 'closing', period: string) => {
    if (type === 'opening') {
      setOpeningPeriod(period);
      updateWorkingHours(openingTime, closingTime, period, closingPeriod);
    } else {
      setClosingPeriod(period);
      updateWorkingHours(openingTime, closingTime, openingPeriod, period);
    }
  };

  return (
    <div id={id} className="space-y-4">
      <Label>{label}{required && <span className="text-red-500 ml-1">*</span>}</Label>
      
      <Select onValueChange={handle24HourChange} defaultValue="Custom Hours">
        <SelectTrigger>
          <SelectValue placeholder="Select hours type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Custom Hours">Custom Hours</SelectItem>
          <SelectItem value="24 Hours">24 Hours</SelectItem>
        </SelectContent>
      </Select>

      {!is24Hours && (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="text-xs">Opening Time</Label>
            <div className="flex space-x-2">
              <Select value={openingTime} onValueChange={(value) => handleTimeChange('opening', value)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {generateTimeOptions().map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={openingPeriod} onValueChange={(value) => handlePeriodChange('opening', value)}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AM">AM</SelectItem>
                  <SelectItem value="PM">PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs">Closing Time</Label>
            <div className="flex space-x-2">
              <Select value={closingTime} onValueChange={(value) => handleTimeChange('closing', value)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {generateTimeOptions().map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={closingPeriod} onValueChange={(value) => handlePeriodChange('closing', value)}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AM">AM</SelectItem>
                  <SelectItem value="PM">PM</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}