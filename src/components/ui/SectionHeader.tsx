'use client';

import { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  action?: ReactNode;
  className?: string;
}

export default function SectionHeader({ title, action, className = '' }: SectionHeaderProps) {
  return (
    <div className={`mb-4 flex items-center justify-between gap-4 ${className}`}>
      <h2
        className="font-semibold text-gray-900"
        style={{
          fontFamily: 'var(--font-primary)',
          fontSize: 'var(--heading-sm)',
        }}
      >
        {title}
      </h2>
      {action}
    </div>
  );
}
