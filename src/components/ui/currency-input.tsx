'use client';

import { Input } from './input';
import { Label } from './label';

interface CurrencyInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  currency?: string;
  required?: boolean;
}

export function CurrencyInput({ label, currency = '₹', required, ...props }: CurrencyInputProps) {
  return (
    <div className="space-y-2">
      {label && <Label htmlFor={props.id}>{label}{required && <span className="text-red-500 ml-1">*</span>}</Label>}
      <div className="flex">
        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
          {currency}
        </span>
        <Input
          type="number"
          {...props}
          className="rounded-l-none"
          placeholder={props.placeholder || "500"}
          min="0"
          step="0.01"
        />
      </div>
    </div>
  );
}