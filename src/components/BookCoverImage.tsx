import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface BookCoverImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

function resolveAssetUrl(url: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (url.startsWith('/') && !url.startsWith(base)) {
    return `${base.replace(/\/$/, '')}${url}`;
  }
  return url;
}

export function BookCoverImage({ src, alt, className = '', fallbackTitle }: BookCoverImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 text-white p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-6 h-6 text-slate-300 mb-2 shrink-0" />
        <span className="text-[11px] font-semibold leading-snug line-clamp-3 text-slate-100">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
