'use client';

import type { RefObject } from 'react';

export interface NavItem {
  label: string;
  path: string;
}

const JOBS_PATH = '/explore-jobs';

interface NavbarTabsProps {
  navItems: NavItem[];
  isActive: (path: string) => boolean;
  itemsRef: RefObject<(HTMLButtonElement | null)[]>;
  indicatorStyle: { left: number; width: number; height: number; top: number } | null;
  isInitial: boolean;
  onTabClick: (path: string) => void;
  onJobsToggleSearch: () => void;
}

export default function NavbarTabs({
  navItems,
  isActive,
  itemsRef,
  indicatorStyle,
  isInitial,
  onTabClick,
  onJobsToggleSearch,
}: NavbarTabsProps) {
  const handleClick = (item: NavItem) => {
    if (item.path === JOBS_PATH && isActive(JOBS_PATH)) {
      onJobsToggleSearch();
    } else {
      onTabClick(item.path);
    }
  };

  return (
    <>
      {indicatorStyle && navItems.some((item) => isActive(item.path)) && (
        <div
          className={`absolute rounded-full ${isInitial ? '' : 'transition-all duration-500 ease-in-out'}`}
          style={{
            left: `${indicatorStyle.left}px`,
            width: `${indicatorStyle.width}px`,
            height: `${indicatorStyle.height}px`,
            top: `${indicatorStyle.top}px`,
            backgroundColor: '#28A8DF',
          }}
        />
      )}
      {navItems.map((item, index) => {
        const active = isActive(item.path);
        return (
          <button
            key={item.path}
            ref={(el) => {
              const arr = itemsRef.current;
              if (arr) arr[index] = el;
            }}
            type="button"
            onClick={() => handleClick(item)}
            className={`relative z-10 min-w-[80px] flex items-center justify-center gap-1 rounded-full text-sm font-medium transition-colors duration-300 ${
              active ? 'text-white' : 'text-slate-600 hover:text-slate-800 bg-transparent'
            }`}
            style={{
              fontFamily: 'Inter, sans-serif',
              padding: '10px 16px',
            }}
          >
            {item.label}
          </button>
        );
      })}
    </>
  );
}
