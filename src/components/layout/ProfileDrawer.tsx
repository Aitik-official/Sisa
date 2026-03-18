'use client';

import Image from 'next/image';

type DrawerLink = {
  label: string;
  href: string;
  icon: React.ReactNode;
  isActive?: (pathname: string) => boolean;
};

export default function ProfileDrawer({
  open,
  onClose,
  pathname,
  userName,
  userEmail,
  profilePhotoUrl,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string | null;
  userName: string;
  userEmail: string;
  profilePhotoUrl: string | null;
  onNavigate: (href: string) => void;
}) {
  const navLinks: DrawerLink[] = [
    {
      label: 'View Profile',
      href: '/personal-details',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/personal-details') || p.startsWith('/profile'),
    },
    {
      label: 'Edit CV',
      href: '/uploadcv',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/uploadcv') || p.startsWith('/cveditor') || p.startsWith('/aicveditor'),
    },
    {
      label: 'My Applications',
      href: '/applications',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/applications') || p.startsWith('/interviews'),
    },
    {
      label: 'Assessments',
      href: '/assessments',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/assessments'),
    },
    {
      label: 'Saved Jobs',
      href: '/saved-jobs',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/saved-jobs'),
    },
    {
      label: 'Courses & Learning',
      href: '/courses',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/courses'),
    },
  ];

  const systemLinks: DrawerLink[] = [
    {
      label: 'Notification Preferences',
      href: '/notification-preferences',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/notification-preferences'),
    },
    {
      label: 'Settings',
      href: '/settings',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v2m0 18v2m11-11h-2M3 12H1m17.364-7.364-1.414 1.414M7.05 16.95l-1.414 1.414m0-11.314 1.414 1.414m11.314 11.314 1.414 1.414" />
        </svg>
      ),
      isActive: (p) => p.startsWith('/settings'),
    },
  ];

  const helpLink: DrawerLink = {
    label: 'Help & Support',
    href: '/help',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8" />
        <path d="M8 12h8" />
      </svg>
    ),
    isActive: (p) => p.startsWith('/help'),
  };

  const resolvedPathname = pathname || '';
  const renderItem = (item: DrawerLink) => {
    const active = item.isActive ? item.isActive(resolvedPathname) : resolvedPathname.startsWith(item.href);
    return (
      <button
        key={item.href}
        type="button"
        onClick={() => {
          onNavigate(item.href);
          onClose();
        }}
        className={`flex w-full items-center gap-3 px-6 py-3 rounded-lg text-left cursor-pointer transition-colors ${
          active ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-100'
        }`}
        style={{ fontFamily: 'var(--font-primary)' }}
      >
        <span className={`${active ? 'text-blue-600' : 'text-gray-500'}`}>{item.icon}</span>
        <span className="text-sm">{item.label}</span>
      </button>
    );
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[10000] bg-black/30 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 z-[10001] h-screen w-[85vw] max-w-[320px] bg-white shadow-xl border-l transform transition-transform duration-300 ease-in-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ borderColor: 'var(--border-light)' }}
        role="dialog"
        aria-modal="true"
        aria-label="Profile menu"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          aria-label="Close menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Profile header */}
        <div className="p-6">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden relative shrink-0">
              {profilePhotoUrl ? (
                <Image
                  src={profilePhotoUrl}
                  alt="User avatar"
                  fill
                  className="object-cover"
                  unoptimized={profilePhotoUrl.startsWith('data:')}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-gray-500">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-lg font-semibold text-gray-900 truncate" style={{ fontFamily: 'var(--font-primary)' }}>
                {userName || 'User'}
              </p>
              <p className="text-sm text-gray-500 truncate" style={{ fontFamily: 'var(--font-primary)' }}>
                {userEmail || 'No email'}
              </p>
              <span className="mt-2 inline-flex items-center px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-600">
                Job Seeker
              </span>
            </div>
          </div>
        </div>

        {/* Links */}
        <nav className="pb-6">
          <div className="space-y-1">{navLinks.map(renderItem)}</div>

          <div className="border-t my-4 mx-6" style={{ borderColor: 'var(--border-light)' }} />

          <div className="space-y-1">{systemLinks.map(renderItem)}</div>

          <div className="border-t my-4 mx-6" style={{ borderColor: 'var(--border-light)' }} />

          <div className="space-y-1">{renderItem(helpLink)}</div>
        </nav>
      </aside>
    </>
  );
}

