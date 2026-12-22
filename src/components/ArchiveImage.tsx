import React, { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ArchiveImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackLabel?: string;
  aspectClass?: string;
}

export const ArchiveImage: React.FC<ArchiveImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackLabel,
  aspectClass,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#071936] via-[#0B2246] to-[#142D54] text-white/90 p-6 text-center ${
          aspectClass || ''
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 mb-2 text-[#F2C200]" strokeWidth={1.5} />
        <p className="font-serif text-sm tracking-wide max-w-xs">{fallbackLabel || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`object-cover ${aspectClass || ''} ${className}`}
      loading="lazy"
    />
  );
};
