'use client';

import { ReactNode } from 'react';
import Card from '@/components/ui/Card';

interface SettingsSectionCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  danger?: boolean;
}

export default function SettingsSectionCard({ title, description, children, className = '', danger = false }: SettingsSectionCardProps) {
  return (
    <Card className={`mb-6 ${danger ? 'border-red-200 bg-red-50/30' : ''} ${className}`} hover={false}>
      <div className="mb-4">
        <h2 className={`text-lg font-semibold ${danger ? 'text-red-600' : 'text-gray-900'}`} style={{ fontFamily: 'var(--font-primary)' }}>
          {title}
        </h2>
        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
      </div>
      <div className="space-y-4">
        {children}
      </div>
    </Card>
  );
}
