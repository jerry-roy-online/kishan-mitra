'use client';

import { Input } from './input';
import { Label } from './label';

interface MobileInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
}

export function MobileInput({ label, required, ...props }: MobileInputProps) {
  return (
    <div className="space-y-2">
      {label && <Label htmlFor={props.id}>{label}{required && <span className="text-red-500 ml-1">*</span>}</Label>}
      <div className="flex">
        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
          +91
        </span>
        <Input
          type="tel"
          {...props}
          className="rounded-l-none"
          placeholder={props.placeholder || "98765 43210"}
          pattern="[0-9]{10}"
          maxLength={10}
        />
      </div>
    </div>
  );
}