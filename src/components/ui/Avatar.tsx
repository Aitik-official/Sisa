'use client';

import Image from 'next/image';

interface AvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = { sm: 32, md: 40, lg: 56 };

export default function Avatar({ src, alt = '', name, size = 'md', className = '' }: AvatarProps) {
  const px = sizes[size];

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-gray-100 ${className}`}
      style={{ width: px, height: px }}
    >
      {src ? (
        <Image src={src} alt={alt || name || 'Avatar'} fill className="object-cover" />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center text-gray-500"
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg width={px * 0.5} height={px * 0.5} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
      )}
    </div>
  );
}
