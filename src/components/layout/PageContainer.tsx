'use client';

import { ReactNode } from 'react';

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export default function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <div className={`max-w-[1320px] mx-auto px-6 lg:px-8 py-8 ${className}`}>
      {children}
    </div>
  );
}
