'use client';

import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ProfileResumePage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Profile" subtitle="Manage your resume versions and related documents." />
      <Card padding="lg" hover={false}>
        <SectionHeader title="Resume" action={<Badge variant="default">Next</Badge>} />
        <p className="text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
          Coming next: resume card + upload drawer using existing `/profile/resume` and `/profile/resume/upload` APIs.
        </p>
      </Card>
    </div>
  );
}

