'use client';

import { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}

export default function PageHeader({ title, subtitle, actions, className = '' }: PageHeaderProps) {
  return (
    <div className={`mb-8 flex flex-wrap items-center justify-between gap-4 ${className}`}>
      <div>
        <h1
          className="font-bold tracking-tight text-gray-900"
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: 'var(--heading-xl)',
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="mt-1 text-sm text-gray-500"
            style={{ fontFamily: 'var(--font-primary)', color: 'var(--text-secondary)' }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
