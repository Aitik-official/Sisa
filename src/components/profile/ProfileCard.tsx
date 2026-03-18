import React from 'react';

interface ProfileCardProps {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export default function ProfileCard({ title, action, children, className = '' }: ProfileCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden ${className}`}>
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {action && (
          <div className="flex items-center">
            {action}
          </div>
        )}
      </div>
      <div className="p-6">
        {children}
      </div>
    </div>
  );
}
