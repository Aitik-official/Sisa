'use client';

import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ProfileProjectsPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Profile" subtitle="Highlight projects that support your target roles." />
      <Card padding="lg" hover={false}>
        <SectionHeader title="Projects" action={<Badge variant="default">Next</Badge>} />
        <p className="text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
          Coming next: project cards + add/edit drawer using existing `/profile/project` APIs.
        </p>
      </Card>
    </div>
  );
}

