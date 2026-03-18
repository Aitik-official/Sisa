'use client';

import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ProfileEducationPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Profile" subtitle="Manage your education history and academic details." />
      <Card padding="lg" hover={false}>
        <SectionHeader title="Education" action={<Badge variant="default">Next</Badge>} />
        <p className="text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
          Coming next: education cards + add/edit drawer using existing `/profile/education` APIs.
        </p>
      </Card>
    </div>
  );
}

