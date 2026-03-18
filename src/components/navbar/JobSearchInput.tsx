'use client';

import { useRef, useEffect } from 'react';

const PLACEHOLDER = 'What Job are you looking for ?';

interface JobSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (query: string) => void;
  placeholderVisible?: boolean;
  autoFocus?: boolean;
}

export default function JobSearchInput({
  value,
  onChange,
  onSearch,
  placeholderVisible = true,
  autoFocus = false,
}: JobSearchInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!autoFocus) return;
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    });
    return () => cancelAnimationFrame(id);
  }, [autoFocus]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onSearch(value.trim());
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder={placeholderVisible ? PLACEHOLDER : ''}
      className="w-full h-11 rounded-full border border-gray-300 bg-white px-5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-gray-400"
      style={{ fontFamily: 'Inter, sans-serif' }}
      aria-label="Job search"
    />
  );
}
