'use client';

import { ReactNode } from 'react';
import Card from './Card';
import SectionHeader from './SectionHeader';

interface DataCardProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function DataCard({ title, children, action, className = '', onClick }: DataCardProps) {
  return (
    <Card className={className} onClick={onClick}>
      <SectionHeader title={title} action={action} />
      {children}
    </Card>
  );
}
