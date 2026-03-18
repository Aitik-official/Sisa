'use client';

interface StatCardProps {
  label: string;
  value: string | number;
  className?: string;
}

export default function StatCard({ label, value, className = '' }: StatCardProps) {
  return (
    <div
      className={`rounded-xl border p-3 ${className}`}
      style={{
        borderColor: 'var(--border-light)',
        backgroundColor: 'var(--background-subtle)',
      }}
    >
      <p className="text-xs text-gray-500" style={{ color: 'var(--text-secondary)' }}>
        {label}
      </p>
      <p
        className="mt-0.5 text-xl font-semibold text-gray-900"
        style={{ fontFamily: 'var(--font-primary)' }}
      >
        {value}
      </p>
    </div>
  );
}
