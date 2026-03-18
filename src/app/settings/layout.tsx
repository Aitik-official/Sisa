'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import Footer from '@/components/common/Footer';
import PageContainer from '@/components/layout/PageContainer';
import Card from '@/components/ui/Card';

type SettingsNavItem = {
  label: string;
  href: string;
};

type SettingsNavGroup = {
  title: string;
  items: SettingsNavItem[];
};

const navGroups: SettingsNavGroup[] = [
  {
    title: 'Account & Security',
    items: [
      { label: 'Account', href: '/settings/account' },
      { label: 'Notification Preferences', href: '/settings/notification-preferences' },
      { label: 'Privacy & Visibility', href: '/settings/privacy-visibility' },
      { label: 'Security', href: '/settings/security' },
    ],
  },
  {
    title: 'Career Preferences',
    items: [
      { label: 'Job Preferences', href: '/settings/job-preferences' },
      { label: 'Interview Preferences', href: '/settings/interview-preferences' },
      { label: 'Learning Preferences', href: '/settings/learning-preferences' },
    ],
  },
  {
    title: 'Support',
    items: [
      { label: 'Help & Support', href: '/settings/help-support' },
    ],
  },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background:
          'linear-gradient(135deg, #e0f2fe 0%, #ecf7fd 12%, #fafbfb 30%, #fdf6f0 55%, #fef5ed 85%, #fef5ed 100%)',
      }}
    >


      <main className="grow overflow-x-hidden">
        <PageContainer className="py-6 sm:py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-6 lg:gap-8 items-start">
            {/* Left sidebar */}
            <Card padding="md" hover={false} className="sticky top-6">
              <nav className="space-y-6">
                {navGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                      {group.title}
                    </h3>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-colors ${
                              active ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700 hover:bg-gray-100'
                            }`}
                            style={{ fontFamily: 'var(--font-primary)' }}
                          >
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
            </Card>

            {/* Right content */}
            <div className="min-w-0">{children}</div>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}

