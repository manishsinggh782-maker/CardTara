import React from 'react';

interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function BrandLogo({ className = '', showWordmark = true }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 rounded-lg"
      >
        <rect width="64" height="64" rx="16" fill="#0F3D34" />
        <g transform="rotate(-14 26 32)">
          <rect x="13" y="16" width="24" height="32" rx="3" fill="#D97742" />
        </g>
        <path
          d="M25 18H44L52 26V48C52 49.6569 50.6569 51 49 51H25C23.3431 51 22 49.6569 22 48V21C22 19.3431 23.3431 18 25 18Z"
          fill="#FAF8F4"
        />
        <path d="M44 18L52 26H46C44.8954 26 44 25.1046 44 24V18Z" fill="#EAE2D6" />
        <path
          d="M37 30L39.2 34.8L44 37L39.2 39.2L37 44L34.8 39.2L30 37L34.8 34.8L37 30Z"
          fill="#0F3D34"
        />
      </svg>
      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-stone-950 dark:text-stone-50">
          Card<span className="text-emerald-800 dark:text-emerald-400">Tara</span>
        </span>
      )}
    </span>
  );
}
