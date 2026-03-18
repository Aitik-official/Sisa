'use client';

import React from 'react';
import ProfileSidebar from './ProfileSidebar';
import ProfileInsightsPanel from './ProfileInsightsPanel';

interface ProfileLayoutProps {
  children: React.ReactNode;
}

export default function ProfileLayout({ children }: ProfileLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Sidebar (3/12 columns) */}
          <div className="md:col-span-3">
            <div className="sticky top-24">
              <ProfileSidebar />
            </div>
          </div>

          {/* Main Content Area (6/12 columns) */}
          <div className="md:col-span-6 space-y-6">
            {children}
          </div>

          {/* Right Panel (3/12 columns) */}
          <div className="md:col-span-3">
            <div className="sticky top-24">
              <ProfileInsightsPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
