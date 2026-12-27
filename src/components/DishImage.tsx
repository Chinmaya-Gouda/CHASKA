import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function DishImage({ src, alt, className = 'w-full h-full object-cover' }: DishImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-light-primary-container via-brand-cream to-light-surface-container flex flex-col items-center justify-center gap-1.5 text-light-primary p-3 text-center`}
      >
        <Utensils className="w-6 h-6 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium text-light-on-surface-variant line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
