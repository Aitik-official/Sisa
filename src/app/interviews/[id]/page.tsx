'use client';

import { useRouter, useParams } from 'next/navigation';

import Footer from '@/components/common/Footer';
import PageContainer from '@/components/layout/PageContainer';
import { PageHeader, Card, Badge, Avatar, PrimaryButton, OutlineButton } from '@/components/ui';

const STAGES = ['Applied', 'Shortlisted', 'Assessment', 'Interview', 'Final Decision'] as const;

export default function InterviewDetailsPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const interviewId = params?.id;

  const roleTitle = 'Senior Frontend Engineer';
  const companyName = 'TechFlow Systems';
  const status = 'Scheduled';
  const currentStage = 'Interview';

  const stageIndex = STAGES.indexOf(currentStage as (typeof STAGES)[number]);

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
          <PageHeader
            title={roleTitle}
            subtitle={`${companyName} • Interview ${status}`}
            actions={
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default" className="text-xs">
                  Interview {status}
                </Badge>
                <OutlineButton size="sm" onClick={() => router.push('/applications?tab=interviews')}>
                  Back to list
                </OutlineButton>
              </div>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-6 lg:gap-8 items-start">
            {/* Left column */}
            <div className="space-y-6">
              {/* Progress tracker */}
              <Card padding="md" hover={false}>
                <div className="flex items-center justify-between mb-4">
                  <h2
                    className="text-sm font-semibold text-gray-900"
                    style={{ fontFamily: 'var(--font-primary)' }}
                  >
                    Interview Progress
                  </h2>
                  <Badge variant="primary" className="text-xs">
                    Stage {stageIndex + 1} of {STAGES.length}
                  </Badge>
                </div>

                <ol className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-3">
                  {STAGES.map((stage, index) => {
                    const isCompleted = index < stageIndex;
                    const isCurrent = index === stageIndex;

                    return (
                      <li key={stage} className="flex-1 flex items-center gap-3">
                        <div className="relative flex items-center gap-3">
                          <div
                            className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold ${
                              isCompleted
                                ? 'bg-emerald-500 text-white border-emerald-500'
                                : isCurrent
                                ? 'bg-blue-50 text-blue-700 border-blue-200'
                                : 'bg-gray-50 text-gray-400 border-gray-200'
                            }`}
                            style={{ fontFamily: 'var(--font-primary)' }}
                          >
                            {isCompleted ? (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            ) : (
                              index + 1
                            )}
                          </div>
                          <div className="min-w-0">
                            <p
                              className={`text-xs font-semibold ${
                                isCompleted || isCurrent ? 'text-gray-900' : 'text-gray-400'
                              }`}
                              style={{ fontFamily: 'var(--font-primary)' }}
                            >
                              {stage}
                            </p>
                            {isCurrent && (
                              <p
                                className="text-[11px] text-blue-600 mt-0.5"
                                style={{ fontFamily: 'var(--font-primary)' }}
                              >
                                Current stage
                              </p>
                            )}
                          </div>
                        </div>
                        {index < STAGES.length - 1 && (
                          <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200" />
                        )}
                      </li>
                    );
                  })}
                </ol>
              </Card>

              {/* Interview information */}
              <Card padding="lg" hover={false}>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <h2
                      className="text-base font-semibold text-gray-900"
                      style={{ fontFamily: 'var(--font-primary)' }}
                    >
                      Interview Information
                    </h2>
                    <p
                      className="mt-1 text-xs text-gray-500"
                      style={{ fontFamily: 'var(--font-primary)' }}
                    >
                      Key details for your upcoming interview.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-700">
                  <div className="space-y-0.5">
                    <dt className="text-xs font-medium text-gray-500">Interview Round</dt>
                    <dd>Technical Architecture Round</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs font-medium text-gray-500">Interview Date</dt>
                    <dd>Oct 24, 2024</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs font-medium text-gray-500">Interview Time</dt>
                    <dd>10:30 AM – 11:30 AM</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs font-medium text-gray-500">Interview Duration</dt>
                    <dd>60 minutes</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs font-medium text-gray-500">Interview Mode</dt>
                    <dd>Online Interview</dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="text-xs font-medium text-gray-500">Timezone</dt>
                    <dd>GMT +01:00 (West Africa Time)</dd>
                  </div>
                </dl>
              </Card>

              {/* Interview panel */}
              <Card padding="lg" hover={false}>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <h2
                      className="text-base font-semibold text-gray-900"
                      style={{ fontFamily: 'var(--font-primary)' }}
                    >
                      Interview Panel
                    </h2>
                    <p
                      className="mt-1 text-xs text-gray-500"
                      style={{ fontFamily: 'var(--font-primary)' }}
                    >
                      Get to know the people you will be speaking with.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      name: 'Sarah Johnson',
                      role: 'Staff Software Engineer – Cloud Infrastructure',
                      department: 'Engineering',
                    },
                    {
                      name: 'David Kim',
                      role: 'Senior Engineering Manager',
                      department: 'Product Engineering',
                    },
                  ].map((member) => (
                    <div
                      key={member.name}
                      className="flex items-start gap-3 rounded-xl border bg-white/60 px-3 py-3"
                      style={{ borderColor: 'var(--border-light)' }}
                    >
                      <Avatar name={member.name} size="md" />
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-sm font-semibold text-gray-900"
                          style={{ fontFamily: 'var(--font-primary)' }}
                        >
                          {member.name}
                        </p>
                        <p
                          className="mt-0.5 text-xs text-gray-600"
                          style={{ fontFamily: 'var(--font-primary)' }}
                        >
                          {member.role}
                        </p>
                        <p
                          className="mt-0.5 text-[11px] text-gray-500"
                          style={{ fontFamily: 'var(--font-primary)' }}
                        >
                          {member.department}
                        </p>
                        <button
                          type="button"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                          style={{ fontFamily: 'var(--font-primary)' }}
                        >
                          <span>View LinkedIn</span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17L17 7" />
                            <path d="M7 7h10v10" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Instructions */}
              <Card padding="lg" hover={false}>
                <div className="mb-3">
                  <h2
                    className="text-base font-semibold text-gray-900"
                    style={{ fontFamily: 'var(--font-primary)' }}
                  >
                    Interview Instructions
                  </h2>
                  <p
                    className="mt-1 text-xs text-gray-500"
                    style={{ fontFamily: 'var(--font-primary)' }}
                  >
                    A quick checklist to help you feel prepared and confident.
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-gray-700">
                  {[
                    'Join the session at least 10 minutes before the scheduled time.',
                    'Ensure you have a stable internet connection and a quiet environment.',
                    'Keep an updated copy of your resume and portfolio handy.',
                    'Test your camera, microphone, and headphones before joining.',
                    'Keep your camera enabled for the duration of the interview unless instructed otherwise.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Right sidebar */}
            <div className="space-y-4 lg:space-y-6">
              <Card padding="lg" hover={false} className="sticky top-6">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2
                      className="text-base font-semibold text-gray-900"
                      style={{ fontFamily: 'var(--font-primary)' }}
                    >
                      Ready for your Interview?
                    </h2>
                    <p
                      className="mt-1 text-xs text-gray-500"
                      style={{ fontFamily: 'var(--font-primary)' }}
                    >
                      Set up your environment and join the session with confidence.
                    </p>
                  </div>
                  <Badge variant="primary" className="text-[11px]">
                    Remote Session
                  </Badge>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-gray-500">Meeting code</p>
                    <p
                      className="rounded-xl bg-gray-50 px-3 py-2 text-sm font-mono text-gray-900 border"
                      style={{ borderColor: 'var(--border-light)' }}
                    >
                      TECH-INTERVIEW-042
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <PrimaryButton size="md" className="w-full">
                      Join Interview
                    </PrimaryButton>
                    <OutlineButton size="md" className="w-full">
                      Test Audio &amp; Video
                    </OutlineButton>
                  </div>

                  <div className="rounded-xl bg-blue-50/80 border px-3 py-3 text-xs text-blue-900 space-y-1.5">
                    <p className="font-semibold">Pro tip</p>
                    <p>
                      Keep a few structured examples ready using the STAR method (Situation, Task, Action, Result) to
                      answer behavioral questions confidently.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}

