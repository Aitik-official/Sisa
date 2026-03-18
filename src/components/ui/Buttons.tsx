'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

const base =
  'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none';

const variants = {
  primary: `
    rounded-lg text-white hover:-translate-y-px
    focus:ring-[var(--primary-color)]/30
  `,
  secondary: `
    rounded-lg text-white
    focus:ring-[var(--secondary-color)]/30
  `,
  outline: `
    rounded-lg border bg-white text-gray-700 hover:bg-gray-50 hover:-translate-y-px hover:shadow-md
    focus:ring-gray-300
  `,
  icon: `
    rounded-xl border bg-white text-gray-600 shadow-sm hover:border-gray-200 hover:shadow-md hover:text-gray-900
  `,
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  className?: string;
}

export function PrimaryButton({
  children,
  size = 'md',
  className = '',
  ...props
}: Omit<ButtonProps, 'variant'>) {
  return (
    <button
      type="button"
      className={`${base} ${variants.primary} ${sizes[size]} ${className}`}
      style={{
        backgroundColor: 'var(--primary-color)',
        padding: size === 'md' ? '10px 18px' : undefined,
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  size = 'md',
  className = '',
  ...props
}: Omit<ButtonProps, 'variant'>) {
  return (
    <button
      type="button"
      className={`${base} ${variants.secondary} ${sizes[size]} ${className}`}
      style={{
        backgroundColor: 'var(--secondary-color)',
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  size = 'md',
  className = '',
  ...props
}: Omit<ButtonProps, 'variant'>) {
  return (
    <button
      type="button"
      className={`${base} ${variants.outline} ${sizes[size]} ${className}`}
      style={{
        borderColor: 'var(--border-color)',
        fontFamily: 'var(--font-primary)',
      }}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconButton({
  children,
  size = 'md',
  className = '',
  title,
  ...props
}: Omit<ButtonProps, 'variant'> & { title?: string }) {
  const sizeClass = size === 'sm' ? 'h-8 w-8' : size === 'md' ? 'h-10 w-10' : 'h-12 w-12';
  return (
    <button
      type="button"
      title={title}
      className={`${base} ${variants.icon} ${sizeClass} shrink-0 ${className}`}
      style={{ borderColor: 'var(--border-light)' }}
      {...props}
    >
      {children}
    </button>
  );
}

export default function Button({
  variant = 'primary',
  children,
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  if (variant === 'primary') return <PrimaryButton size={size} className={className} {...props}>{children}</PrimaryButton>;
  if (variant === 'secondary') return <SecondaryButton size={size} className={className} {...props}>{children}</SecondaryButton>;
  if (variant === 'outline') return <OutlineButton size={size} className={className} {...props}>{children}</OutlineButton>;
  if (variant === 'icon') return <IconButton size={size} className={className} {...props}>{children}</IconButton>;
  return <PrimaryButton size={size} className={className} {...props}>{children}</PrimaryButton>;
}
