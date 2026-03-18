'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import JobSearchInput from './JobSearchInput';

const SEARCH_TRANSITION = { duration: 0.3, ease: 'easeInOut' };
const FADE_DURATION = 0.2;

interface NavbarSearchModeProps {
  onExitSearchMode: () => void;
  onSearch: (query: string) => void;
}

export default function NavbarSearchMode({
  onExitSearchMode,
  onSearch,
}: NavbarSearchModeProps) {
  const [searchValue, setSearchValue] = useState('');
  const [placeholderVisible, setPlaceholderVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setPlaceholderVisible(true), 280);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      {/* Hamburger: exits search mode and returns to tabs */}
      <motion.button
        type="button"
        onClick={onExitSearchMode}
        className="flex items-center justify-center shrink-0 p-2 text-slate-700 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
        aria-label="Close search and return to menu"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: FADE_DURATION }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 12h16M4 6h16M4 18h16" />
        </svg>
      </motion.button>

      {/* Search input wrapper: flex items-center so textbox is vertically centered; key forces layout recalc when mounted */}
      <motion.div
        layout
        className="flex-1 min-w-0 flex items-center w-full max-w-3xl mx-auto overflow-hidden"
        initial={{ width: 0 }}
        animate={{ width: '100%' }}
        exit={{ width: 0, minWidth: 0 }}
        transition={SEARCH_TRANSITION}
      >
        <JobSearchInput
          value={searchValue}
          onChange={setSearchValue}
          onSearch={onSearch}
          placeholderVisible={placeholderVisible}
          autoFocus
        />
      </motion.div>

      {/* Search magnifier icon */}
      <motion.button
        type="button"
        onClick={() => onSearch(searchValue.trim())}
        className="shrink-0 p-2 text-slate-700 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
        aria-label="Search"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.15, duration: FADE_DURATION }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </motion.button>
    </>
  );
}
