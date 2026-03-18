'use client';

import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ProfileSkillsPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Profile" subtitle="Showcase your skills and strengths." />
      <Card padding="lg" hover={false}>
        <SectionHeader title="Skills" action={<Badge variant="default">Next</Badge>} />
        <p className="text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
          Coming next: skill chips + add/edit drawer using existing `/profile/skills` APIs.
        </p>
      </Card>
    </div>
  );
}

