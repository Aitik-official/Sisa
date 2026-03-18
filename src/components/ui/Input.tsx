'use client';

import { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          className="mb-1 block text-sm font-medium text-gray-700"
          style={{ fontFamily: 'var(--font-primary)', color: 'var(--text-primary)' }}
        >
          {label}
        </label>
      )}
      <input
        className={`
          w-full rounded-lg border bg-white px-3 py-2 text-sm transition
          placeholder:text-gray-400 focus:outline-none focus:ring-2
          ${error ? 'border-red-500 focus:ring-red-500/20' : 'border-gray-200 focus:ring-[var(--primary-color)]/20 focus:border-[var(--primary-color)]'}
          ${className}
        `}
        style={{ fontFamily: 'var(--font-primary)' }}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
