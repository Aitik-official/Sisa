'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo, useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

type NavGroupKey =
  | 'profile'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'preferences'
  | 'eligibility'
  | 'resume';

type NavGroup = {
  key: NavGroupKey;
  label: string;
  items: Array<{ label: string; href: string }>;
};

const groups: NavGroup[] = [
  { key: 'profile', label: 'Profile', items: [{ label: 'Overview', href: '/profile/overview' }] },
  { key: 'experience', label: 'Experience', items: [{ label: 'Experience', href: '/profile/experience' }] },
  { key: 'education', label: 'Education', items: [{ label: 'Education', href: '/profile/education' }] },
  { key: 'skills', label: 'Skills', items: [{ label: 'Skills', href: '/profile/skills' }] },
  { key: 'projects', label: 'Projects', items: [{ label: 'Projects', href: '/profile/projects' }] },
  { key: 'preferences', label: 'Preferences', items: [{ label: 'Preferences', href: '/profile/preferences' }] },
  { key: 'resume', label: 'Resume', items: [{ label: 'Resume', href: '/profile/resume' }] },
];

export default function ProfileSidebar({
  userName = 'User',
  userRoleLabel = 'Job Seeker',
  scoreLabel = 'Profile score',
  scoreValue = 0,
  profilePhotoUrl,
  completionByGroup,
}: {
  userName?: string;
  userRoleLabel?: string;
  scoreLabel?: string;
  scoreValue?: number;
  profilePhotoUrl?: string | null;
  completionByGroup?: Partial<Record<NavGroupKey, number>>;
}) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<Record<NavGroupKey, boolean>>(() => ({
    profile: true,
    experience: true,
    education: false,
    skills: false,
    projects: false,
    certifications: false,
    preferences: false,
    eligibility: false,
    resume: false,
  }));

  const activeHref = useMemo(() => {
    const all = groups.flatMap((g) => g.items);
    return all.find((i) => pathname === i.href || pathname?.startsWith(`${i.href}/`))?.href || '/profile/overview';
  }, [pathname]);

  const toggle = (key: NavGroupKey) => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <Card padding="md" hover={false} className="sticky top-6">
      {/* User card */}
      <div className="flex items-start gap-4">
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
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-gray-900 truncate" style={{ fontFamily: 'var(--font-primary)' }}>
            {userName}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <Badge variant="primary">{userRoleLabel}</Badge>
            <span className="text-xs text-gray-500" style={{ fontFamily: 'var(--font-primary)' }}>
              {scoreLabel}:{' '}
              <span className="font-semibold text-gray-900">{scoreValue}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        {groups.map((group) => {
          const pct = completionByGroup?.[group.key];
          const isExpanded = expanded[group.key];
          const groupHasActive = group.items.some((i) => i.href === activeHref);

          return (
            <div key={group.key} className="rounded-xl">
              <button
                type="button"
                onClick={() => toggle(group.key)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                  groupHasActive ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50 text-gray-800'
                }`}
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                <span className="text-sm font-semibold">{group.label}</span>
                <div className="flex items-center gap-2">
                  {typeof pct === 'number' && (
                    <span className="text-[11px] text-gray-500">{Math.round(pct)}%</span>
                  )}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </button>

              {isExpanded && (
                <div className="mt-1 space-y-1 pl-1">
                  {group.items.map((item) => {
                    const active = item.href === activeHref;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                          active ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                        style={{ fontFamily: 'var(--font-primary)' }}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}

