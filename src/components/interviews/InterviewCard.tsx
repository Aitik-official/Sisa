import { ReactNode } from 'react';
import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { PrimaryButton, OutlineButton, IconButton } from '@/components/ui';

export type InterviewStatus = 'Scheduled' | 'Rescheduled' | 'Completed' | 'Cancelled';

export interface InterviewCardProps {
  id: string;
  companyName: string;
  companyLogoUrl?: string | null;
  roleTitle: string;
  roundName: string;
  dateLabel: string;
  timeLabel: string;
  modeLabel: string;
  status: InterviewStatus;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  onOpenDetails?: () => void;
  moreActions?: ReactNode;
}

function getStatusVariant(status: InterviewStatus) {
  switch (status) {
    case 'Rescheduled':
      return 'primary';
    case 'Completed':
      return 'success';
    case 'Cancelled':
      return 'error';
    case 'Scheduled':
    default:
      return 'default';
  }
}

export default function InterviewCard({
  companyName,
  companyLogoUrl,
  roleTitle,
  roundName,
  dateLabel,
  timeLabel,
  modeLabel,
  status,
  primaryActionLabel = 'Join Interview',
  secondaryActionLabel = 'View Details',
  onPrimaryAction,
  onSecondaryAction,
  onOpenDetails,
  moreActions,
}: InterviewCardProps) {
  const handleSecondaryClick = () => {
    if (onSecondaryAction) {
      onSecondaryAction();
      return;
    }
    if (onOpenDetails) {
      onOpenDetails();
    }
  };

  return (
    <Card padding="lg" hover className="h-full flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <Avatar src={companyLogoUrl || undefined} name={companyName} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p
                className="text-xs font-medium uppercase tracking-wide text-gray-500"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                {companyName}
              </p>
              <h3
                className="mt-1 text-base sm:text-lg font-semibold text-gray-900"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                {roleTitle}
              </h3>
              <p
                className="mt-0.5 text-xs sm:text-sm text-gray-500"
                style={{ fontFamily: 'var(--font-primary)' }}
              >
                {roundName}
              </p>
            </div>
            <Badge variant={getStatusVariant(status)} className="mt-1">
              {status}
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-gray-600">
            <div className="space-y-0.5">
              <p className="font-medium text-gray-800">Date &amp; Time</p>
              <p>{dateLabel}</p>
              <p>{timeLabel}</p>
            </div>
            <div className="space-y-0.5">
              <p className="font-medium text-gray-800">Mode</p>
              <p>{modeLabel}</p>
            </div>
            <div className="space-y-0.5">
              <p className="font-medium text-gray-800">Round</p>
              <p>{roundName}</p>
            </div>
          </div>
        </div>
        <div className="-mt-1 ml-1">
          <IconButton
            size="sm"
            title="More options"
            className="border-none shadow-none hover:shadow-sm"
            aria-label="More interview options"
          >
            <span className="sr-only">More options</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-500"
            >
              <circle cx="5" cy="12" r="1" />
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
            </svg>
          </IconButton>
          {moreActions}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-gray-500">
          <span>Ensure you join a few minutes early to test your setup.</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <OutlineButton size="sm" onClick={handleSecondaryClick}>
            {secondaryActionLabel}
          </OutlineButton>
          <PrimaryButton size="sm" onClick={onPrimaryAction}>
            {primaryActionLabel}
          </PrimaryButton>
        </div>
      </div>
    </Card>
  );
}

