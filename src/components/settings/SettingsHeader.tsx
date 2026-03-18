'use client';

interface SettingsHeaderProps {
  title: string;
  subtitle: string;
}

export default function SettingsHeader({ title, subtitle }: SettingsHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-primary)' }}>
        {title}
      </h1>
      <p className="text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}
