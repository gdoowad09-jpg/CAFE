import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#056D7C] via-[#0799AD] to-[#044F5A] p-4 text-center text-white ${className}`}
      >
        <UtensilsCrossed className="mb-2 h-8 w-8 text-[#FFCC27]" aria-hidden="true" />
        <span className="font-display text-sm font-bold tracking-wide text-[#FFCC27]">
          {fallbackTitle || 'Avenue Cafe'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
