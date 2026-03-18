'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import NavbarTabs from './NavbarTabs';
import type { NavItem } from './NavbarHamburgerMenu';

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/candidate-dashboard' },
  { label: 'Jobs', path: '/explore-jobs' },
  { label: 'Applications', path: '/applications' },
  { label: 'Courses', path: '/courses' },
  { label: 'Profile', path: '/profile' },
];

const JOBS_PATH = '/explore-jobs';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [showJobSearch, setShowJobSearch] = useState(false);
  const [jobSearchValue, setJobSearchValue] = useState('');
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
    height: number;
    top: number;
  } | null>(() => {
    try {
      const saved = sessionStorage.getItem('navIndicatorStyle');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isInitial, setIsInitial] = useState(() => !indicatorStyle);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const isActive = useCallback(
    (path: string) => {
      if (path === '/candidate-dashboard') {
        return pathname === path || pathname === '/';
      }

      if (path === '/applications') {
        // Treat interview details as part of Applications so the tab stays active
        return pathname?.startsWith('/applications') || pathname?.startsWith('/interviews');
      }

      return pathname?.startsWith(path);
    },
    [pathname]
  );

  useEffect(() => {
    const updateIndicator = () => {
      const activeIndex = navItems.findIndex((item) => isActive(item.path));
      if (activeIndex !== -1 && itemsRef.current[activeIndex]) {
        const activeElement = itemsRef.current[activeIndex];
        if (activeElement) {
          const newStyle = {
            left: activeElement.offsetLeft,
            width: activeElement.offsetWidth,
            height: activeElement.offsetHeight,
            top: activeElement.offsetTop,
          };
          setIndicatorStyle(newStyle);
          sessionStorage.setItem('navIndicatorStyle', JSON.stringify(newStyle));
          if (isInitial) {
            setTimeout(() => setIsInitial(false), 50);
          }
        }
      }
    };
    updateIndicator();
    const timer = setTimeout(updateIndicator, 100);
    window.addEventListener('resize', updateIndicator);
    return () => {
      window.removeEventListener('resize', updateIndicator);
      clearTimeout(timer);
    };
  }, [pathname, isActive, isInitial]);

  // Close the expanded search if we leave the Jobs page
  useEffect(() => {
    if (!pathname?.startsWith(JOBS_PATH)) {
      setShowJobSearch(false);
    }
  }, [pathname]);

  // Close on outside click
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      const el = navRef.current;
      if (!el) return;
      if (!el.contains(e.target as Node)) setShowJobSearch(false);
    };
    if (showJobSearch) document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [showJobSearch]);

  const handleTabClick = (path: string) => {
    setShowJobSearch(false);
    router.push(path);
  };

  const handleJobsToggleSearch = () => {
    if (pathname?.startsWith(JOBS_PATH)) {
      setShowJobSearch((prev) => !prev);
    } else {
      setShowJobSearch(false);
      router.push(JOBS_PATH);
    }
  };

  const handleSearchJobsButtonClick = () => {
    if (pathname?.startsWith(JOBS_PATH)) {
      setShowJobSearch(true);
    } else {
      router.push(JOBS_PATH);
    }
  };

  const handleSearch = () => {
    const q = jobSearchValue.trim();
    if (!q) return;
    router.push(`${JOBS_PATH}?q=${encodeURIComponent(q)}`);
  };

  const isJobsPage = pathname?.startsWith(JOBS_PATH) ?? false;

  return (
    <nav
      ref={navRef}
      className="relative hidden lg:flex items-center justify-center gap-1 px-4 py-2.5 rounded-full min-w-0 max-w-[900px] overflow-visible"
      style={{ background: '#FFFFFF', boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)' }}
    >
      {/* ── Tabs row + Search trigger pill ──────────────────────────────── */}
      <div className="flex items-center w-full">
        <div className="relative flex-1 flex items-center justify-center gap-1">
          <NavbarTabs
            navItems={navItems}
            isActive={isActive}
            itemsRef={itemsRef}
            indicatorStyle={indicatorStyle}
            isInitial={isInitial}
            onTabClick={handleTabClick}
            onJobsToggleSearch={handleJobsToggleSearch}
          />
        </div>

        {/* Search Jobs trigger — Framer Motion width + fade */}
        <AnimatePresence>
          {isJobsPage && !showJobSearch && (
            <motion.div
              key="search-trigger"
              initial={{ width: 0, opacity: 0, marginLeft: 0 }}
              animate={{ width: 148, opacity: 1, marginLeft: 16 }}
              exit={{ width: 0, opacity: 0, marginLeft: 0 }}
              transition={{
                width: { duration: 0.38, ease: [0.4, 0, 0.2, 1], delay: 0.08 },
                opacity: { duration: 0.22, ease: 'easeOut', delay: 0.14 },
                marginLeft: { duration: 0.38, ease: [0.4, 0, 0.2, 1], delay: 0.08 },
              }}
              className="overflow-hidden"
              style={{ flexShrink: 0 }}
            >
              <motion.button
                type="button"
                onClick={handleSearchJobsButtonClick}
                aria-label="Search jobs"
                initial={{ scale: 0.9, y: -6 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: -6 }}
                transition={{ duration: 0.22, ease: 'easeOut', delay: 0.18 }}
                className="flex items-center gap-2 text-xs xl:text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors"
              >
                <motion.span
                  initial={{ opacity: 0, rotate: -15 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, delay: 0.22 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </motion.span>
                <span className="hidden xl:inline">Search Jobs</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Expanded search overlay — drops down below the nav pill ──────── */}
      <AnimatePresence>
        {showJobSearch && (
          <motion.div
            key="search-overlay"
            initial={{ opacity: 0, y: -10, scaleY: 0.94 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -10, scaleY: 0.94 }}
            transition={{ duration: 0.26, ease: [0.34, 1.3, 0.64, 1] }}
            style={{ transformOrigin: 'top center' }}
            className="absolute left-0 right-0 top-full mt-3 z-40"
          >
            <div className="w-full max-w-3xl mx-auto px-4">
              <motion.div
                className="relative rounded-full"
                initial={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
                animate={{ boxShadow: '0 0 0 3px rgba(40,168,225,0.18), 0 14px 36px rgba(0,0,0,0.13)' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {/* Icon inside input — fades in with slight delay */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.75 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.75 }}
                  transition={{ duration: 0.18, delay: 0.12 }}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </motion.div>

                <input
                  ref={searchInputRef}
                  type="text"
                  value={jobSearchValue}
                  onChange={(e) => setJobSearchValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') { e.preventDefault(); handleSearch(); }
                    if (e.key === 'Escape') { setShowJobSearch(false); }
                  }}
                  placeholder="I am looking for the Data Analyst role in Yaoundé"
                  className="w-full rounded-full border bg-white pl-12 pr-14 py-4 text-base focus:outline-none focus:ring-2 focus:ring-offset-0"
                  style={{
                    borderColor: 'var(--border-color)',
                    fontFamily: 'Inter, sans-serif',
                    ['--tw-ring-color' as string]: 'rgba(40,168,225,0.35)',
                  }}
                  // Autofocus once the enter animation lands
                  autoFocus
                />

                {/* Submit button — pops in */}
                <motion.button
                  type="button"
                  onClick={handleSearch}
                  aria-label="Search jobs"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18, delay: 0.14 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.93 }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
