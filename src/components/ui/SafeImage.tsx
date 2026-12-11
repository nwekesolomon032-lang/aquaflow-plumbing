import * as React from 'react';
import {Wrench} from 'lucide-react';
import {cn} from '@/src/lib/utils';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({src, alt, className, fallbackTitle}: SafeImageProps) {
  const [hasError, setHasError] = React.useState(false);

  React.useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center bg-[#0B1F3A] text-white p-6 text-center',
          className
        )}
      >
        <Wrench className="h-8 w-8 text-[#38BDF8] mb-3" aria-hidden="true" />
        <p className="font-display text-sm font-semibold tracking-tight">
          {fallbackTitle || 'Aquaflow Plumbing & Maintenance'}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={cn('block w-full h-full object-cover', className)}
    />
  );
}
