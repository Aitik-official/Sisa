'use client';

import { useEffect, useMemo, useState } from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import SectionHeader from '@/components/ui/SectionHeader';
import { fetchProfileCompleteness, type ProfileCompletenessResponse } from '@/lib/profile-completion';

export default function ProfileInsightsPanel() {
  const [candidateId, setCandidateId] = useState<string | null>(null);
  const [completeness, setCompleteness] = useState<ProfileCompletenessResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCandidateId(sessionStorage.getItem('candidateId'));
  }, []);

  useEffect(() => {
    if (!candidateId) return;
    let active = true;
    setLoading(true);
    fetchProfileCompleteness(candidateId)
      .then((data) => {
        if (!active) return;
        setCompleteness(data);
      })
      .catch(() => {
        if (!active) return;
        setCompleteness(null);
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [candidateId]);

  const missing = useMemo(() => {
    return (completeness?.sections || []).filter((s) => !s.isComplete).slice(0, 4);
  }, [completeness]);

  return (
    <div className="space-y-5">
      <Card padding="lg" hover={false}>
        <SectionHeader title="Insights" action={loading ? <Badge variant="default">Loading</Badge> : undefined} />
        <div className="space-y-4" style={{ fontFamily: 'var(--font-primary)' }}>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">Profile completeness</p>
            <p className="text-sm font-semibold text-gray-900">{completeness?.percentage ?? 0}%</p>
          </div>
          <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-500 transition-all"
              style={{ width: `${completeness?.percentage ?? 0}%` }}
            />
          </div>
          <div className="pt-2 border-t" style={{ borderColor: 'var(--border-light)' }}>
            <p className="text-sm font-semibold text-gray-900">Next best steps</p>
            {missing.length > 0 ? (
              <ul className="mt-2 space-y-2">
                {missing.map((s) => (
                  <li key={s.key} className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm text-gray-700 truncate">{s.label}</p>
                      <p className="text-xs text-gray-500 truncate">{s.missingFields.join(', ') || 'Missing fields'}</p>
                    </div>
                    <Badge variant="warning">Missing</Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-gray-600">Your profile looks complete. Great work.</p>
            )}
          </div>
        </div>
      </Card>

      <Card padding="lg" hover={false}>
        <SectionHeader title="AI Suggestions" action={<Badge variant="default">Preview</Badge>} />
        <div className="space-y-2 text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
          <p>Coming next: tailored suggestions to improve discoverability and match score.</p>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            <li>Highlight measurable impact in your most recent role.</li>
            <li>Add 2–3 projects aligned to your target roles.</li>
            <li>Ensure your resume version is up to date.</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}

