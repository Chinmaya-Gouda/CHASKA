import { useState } from 'react';

interface AvatarProps {
  src: string;
  name: string;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ML';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Avatar({ src, name, className = 'w-10 h-10' }: AvatarProps) {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        role="img"
        aria-label={name}
        className={`${className} rounded-full bg-light-primary-container text-light-primary font-headline flex items-center justify-center shrink-0 select-none text-sm font-semibold`}
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={`${className} rounded-full object-cover shrink-0`}
    />
  );
}
