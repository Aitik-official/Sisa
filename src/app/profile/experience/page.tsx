'use client';

import { useEffect, useMemo, useState } from 'react';
import PageHeader from '@/components/ui/PageHeader';
import Card from '@/components/ui/Card';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/profile/EmptyState';
import ProfileRightDrawer from '@/components/profile/ProfileRightDrawer';
import { PrimaryButton, OutlineButton } from '@/components/ui';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

type ExperienceTab = 'work' | 'internship' | 'gap';

type WorkExperienceItem = {
  id: string;
  title?: string;
  company?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
};

type InternshipItem = {
  id: string;
  title?: string;
  company?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
};

type GapExplanation = {
  gapCategory?: string;
  gapDuration?: string;
  reasonForGap?: string;
  coursesText?: string;
};

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { method: 'GET', headers: { 'Content-Type': 'application/json' } });
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error((data as any)?.message || 'Request failed');
  }
  return (data as any)?.data ?? (data as T);
}

export default function ProfileExperiencePage() {
  const qc = useQueryClient();
  const [candidateId, setCandidateId] = useState<string | null>(null);
  const [tab, setTab] = useState<ExperienceTab>('work');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // drawer form (minimal v1)
  const [formTitle, setFormTitle] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [savingError, setSavingError] = useState<string | null>(null);

  useEffect(() => {
    setCandidateId(sessionStorage.getItem('candidateId'));
  }, []);

  const workQueryKey = useMemo(() => ['profile', 'work-experience', candidateId], [candidateId]);
  const internshipQueryKey = useMemo(() => ['profile', 'internship', candidateId], [candidateId]);
  const gapQueryKey = useMemo(() => ['profile', 'gap-explanation', candidateId], [candidateId]);

  const work = useQuery({
    queryKey: workQueryKey,
    enabled: Boolean(candidateId),
    queryFn: () => fetchJson<WorkExperienceItem[]>(`${API_BASE_URL}/profile/work-experience/${candidateId}`),
  });

  const internship = useQuery({
    queryKey: internshipQueryKey,
    enabled: Boolean(candidateId),
    queryFn: () => fetchJson<InternshipItem[]>(`${API_BASE_URL}/profile/internship/${candidateId}`),
  });

  const gap = useQuery({
    queryKey: gapQueryKey,
    enabled: Boolean(candidateId),
    queryFn: () => fetchJson<GapExplanation | null>(`${API_BASE_URL}/profile/gap-explanation/${candidateId}`),
  });

  const addWorkMutation = useMutation({
    mutationFn: async () => {
      if (!candidateId) throw new Error('Missing candidate ID');
      const body = {
        title: formTitle,
        company: formCompany,
        location: formLocation,
      };
      const res = await fetch(`${API_BASE_URL}/profile/work-experience/${candidateId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error((data as any)?.message || 'Failed to save work experience');
      return (data as any)?.data ?? data;
    },
    onMutate: async () => {
      setSavingError(null);
      await qc.cancelQueries({ queryKey: workQueryKey });
      const prev = qc.getQueryData<WorkExperienceItem[]>(workQueryKey) || [];
      const optimistic: WorkExperienceItem = {
        id: `tmp-${Date.now()}`,
        title: formTitle,
        company: formCompany,
        location: formLocation,
      };
      qc.setQueryData<WorkExperienceItem[]>(workQueryKey, [optimistic, ...prev]);
      return { prev };
    },
    onError: (err, _vars, ctx) => {
      qc.setQueryData(workQueryKey, ctx?.prev);
      setSavingError(err instanceof Error ? err.message : 'Failed to save');
    },
    onSuccess: () => {
      setDrawerOpen(false);
      setFormTitle('');
      setFormCompany('');
      setFormLocation('');
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: workQueryKey });
    },
  });

  const tabs = [
    { key: 'work' as const, label: 'Work', count: work.data?.length ?? 0 },
    { key: 'internship' as const, label: 'Internship', count: internship.data?.length ?? 0 },
    { key: 'gap' as const, label: 'Gap', count: gap.data ? 1 : 0 },
  ];

  return (
    <div className="space-y-5">
      <PageHeader title="Profile" subtitle="Manage your work history, internships, and any gaps." />

      <Card padding="lg" hover={false}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeader title="Experience" className="mb-0" />
          <PrimaryButton size="sm" onClick={() => setDrawerOpen(true)}>
            Add
          </PrimaryButton>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  active ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-white text-gray-600 border border-gray-100 hover:bg-gray-50'
                }`}
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                {t.label}{' '}
                <span className="ml-1 text-xs text-gray-500">
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          {tab === 'work' && (
            <>
              {work.isLoading ? (
                <p className="text-sm text-gray-500" style={{ fontFamily: 'var(--font-primary)' }}>
                  Loading work experience…
                </p>
              ) : (work.data?.length ?? 0) > 0 ? (
                <div className="space-y-4">
                  {work.data!.map((item) => (
                    <div key={item.id} className="rounded-2xl border bg-white p-5 shadow-sm" style={{ borderColor: 'var(--border-light)' }}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate" style={{ fontFamily: 'var(--font-primary)' }}>
                            {item.title || 'Untitled role'}
                          </p>
                          <p className="text-sm text-gray-500 truncate" style={{ fontFamily: 'var(--font-primary)' }}>
                            {item.company || 'Company'}{item.location ? ` • ${item.location}` : ''}
                          </p>
                        </div>
                        <Badge variant="default">Work</Badge>
                      </div>
                      {item.description && (
                        <p className="mt-3 text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No work experience yet"
                  description="Add your roles to strengthen your profile and improve job matching."
                  action={
                    <PrimaryButton size="sm" onClick={() => setDrawerOpen(true)}>
                      Add work experience
                    </PrimaryButton>
                  }
                />
              )}
            </>
          )}

          {tab === 'internship' && (
            <>
              {internship.isLoading ? (
                <p className="text-sm text-gray-500" style={{ fontFamily: 'var(--font-primary)' }}>
                  Loading internships…
                </p>
              ) : (internship.data?.length ?? 0) > 0 ? (
                <div className="space-y-4">
                  {internship.data!.map((item) => (
                    <div key={item.id} className="rounded-2xl border bg-white p-5 shadow-sm" style={{ borderColor: 'var(--border-light)' }}>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate" style={{ fontFamily: 'var(--font-primary)' }}>
                            {item.title || 'Internship'}
                          </p>
                          <p className="text-sm text-gray-500 truncate" style={{ fontFamily: 'var(--font-primary)' }}>
                            {item.company || 'Company'}
                          </p>
                        </div>
                        <Badge variant="default">Internship</Badge>
                      </div>
                      {item.description && (
                        <p className="mt-3 text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No internships yet"
                  description="Add internships to show early experience and growth."
                  action={
                    <PrimaryButton size="sm" onClick={() => setDrawerOpen(true)}>
                      Add internship
                    </PrimaryButton>
                  }
                />
              )}
            </>
          )}

          {tab === 'gap' && (
            <>
              {gap.isLoading ? (
                <p className="text-sm text-gray-500" style={{ fontFamily: 'var(--font-primary)' }}>
                  Loading gap explanation…
                </p>
              ) : gap.data ? (
                <div className="rounded-2xl border bg-white p-5 shadow-sm" style={{ borderColor: 'var(--border-light)' }}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900" style={{ fontFamily: 'var(--font-primary)' }}>
                        Gap Explanation
                      </p>
                      <p className="text-sm text-gray-500" style={{ fontFamily: 'var(--font-primary)' }}>
                        {gap.data.gapCategory || '—'}{gap.data.gapDuration ? ` • ${gap.data.gapDuration}` : ''}
                      </p>
                    </div>
                    <Badge variant="warning">Gap</Badge>
                  </div>
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600" style={{ fontFamily: 'var(--font-primary)' }}>
                    <div>
                      <p className="text-xs text-gray-500">Reason</p>
                      <p>{gap.data.reasonForGap || '—'}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Courses / training</p>
                      <p>{gap.data.coursesText || '—'}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyState
                  title="No gap explanation"
                  description="If you have a career gap, add a short explanation to provide context."
                  action={
                    <PrimaryButton size="sm" onClick={() => setDrawerOpen(true)}>
                      Add gap explanation
                    </PrimaryButton>
                  }
                />
              )}
            </>
          )}
        </div>
      </Card>

      <ProfileRightDrawer
        open={drawerOpen}
        title={tab === 'work' ? 'Add Work Experience' : tab === 'internship' ? 'Add Internship' : 'Add Gap Explanation'}
        onClose={() => {
          setDrawerOpen(false);
          setSavingError(null);
        }}
      >
        <div className="space-y-4" style={{ fontFamily: 'var(--font-primary)' }}>
          <p className="text-sm text-gray-600">
            This is the first drawer-based editor. Next, we’ll expand fields to match the existing data model and endpoints.
          </p>

          {savingError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {savingError}
            </div>
          )}

          {tab !== 'gap' ? (
            <>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Title</label>
                <input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
                  style={{ borderColor: 'var(--border-light)' }}
                  placeholder="e.g. Senior Frontend Engineer"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Company</label>
                <input
                  value={formCompany}
                  onChange={(e) => setFormCompany(e.target.value)}
                  className="w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
                  style={{ borderColor: 'var(--border-light)' }}
                  placeholder="e.g. TechFlow Systems"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500">Location</label>
                <input
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  className="w-full rounded-xl border px-4 py-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-100"
                  style={{ borderColor: 'var(--border-light)' }}
                  placeholder="e.g. Remote"
                />
              </div>
            </>
          ) : (
            <div className="rounded-xl border bg-gray-50 px-4 py-4 text-sm text-gray-600" style={{ borderColor: 'var(--border-light)' }}>
              Gap Explanation drawer fields will be wired next using the existing `/profile/gap-explanation/:candidateId` APIs.
            </div>
          )}

          <div className="pt-2 flex items-center justify-end gap-2">
            <OutlineButton size="sm" onClick={() => setDrawerOpen(false)}>
              Cancel
            </OutlineButton>
            <PrimaryButton
              size="sm"
              onClick={() => addWorkMutation.mutate()}
              disabled={tab !== 'work' || addWorkMutation.isPending || !formTitle.trim() || !formCompany.trim()}
            >
              {addWorkMutation.isPending ? 'Saving…' : 'Save'}
            </PrimaryButton>
          </div>
        </div>
      </ProfileRightDrawer>
    </div>
  );
}

