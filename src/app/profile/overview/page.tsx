'use client';

import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';

export default function ProfileOverviewPage() {
  return (
    <div className="space-y-5">
      <PageHeader title="Profile" subtitle="Overview of your profile sections and progress." />
      <Card padding="lg" hover={false}>
        <SectionHeader title="Overview" />
        <p className="text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
          This is the new modular profile system. Use the sidebar to navigate to sections like Experience, Education, and Resume.
        </p>
      </Card>
    </div>
  );
}

