'use client';

import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ProfilePreferencesPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Profile" subtitle="Manage career preferences that influence recommendations." />
      <Card padding="lg" hover={false}>
        <SectionHeader title="Preferences" action={<Badge variant="default">Next</Badge>} />
        <p className="text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
          Coming next: preference cards + edit drawer using existing `/profile/career-preferences` APIs.
        </p>
      </Card>
    </div>
  );
}

