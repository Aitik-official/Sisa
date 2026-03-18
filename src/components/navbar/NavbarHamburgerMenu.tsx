'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface NavItem {
  label: string;
  path: string;
}

interface NavbarHamburgerMenuProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: (path: string) => void;
  items: NavItem[];
}

export default function NavbarHamburgerMenu({
  isOpen,
  onToggle,
  onClose,
  onNavigate,
  items,
}: NavbarHamburgerMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const handleItemClick = (path: string) => {
    onNavigate(path);
    onClose();
  };

  return (
    <div className="relative flex items-center shrink-0" ref={ref}>
      <button
        type="button"
        onClick={onToggle}
        className="p-2 text-slate-700 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
        aria-label="Open menu"
        aria-expanded={isOpen}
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
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 top-full mt-2 w-48 rounded-xl bg-white py-2 shadow-lg ring-1 ring-slate-200 z-50"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {items.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleItemClick(item.path)}
                className="w-full px-4 py-2.5 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
