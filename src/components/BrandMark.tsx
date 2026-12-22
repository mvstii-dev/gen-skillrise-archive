import React from 'react';

interface BrandMarkProps {
  className?: string;
  variant?: 'dark' | 'light' | 'crest';
}

/**
 * GEN SKILLRISE Vocational Hub monogram inspired by the official PDF identity:
 * interlocked deep navy G and bright orange S with spark accent.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = 'w-9 h-9',
  variant = 'dark',
}) => {
  const gColor = variant === 'light' || variant === 'crest' ? '#FFFFFF' : '#132645';
  const sColor = '#F26513';
  const sparkColor = variant === 'light' || variant === 'crest' ? '#FF8F4C' : '#132645';

  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stylized G arc */}
      <path
        d="M31 15C27.5 11.2 22.8 9.2 17.5 9.8C9.8 10.7 4 17.5 4 26.2C4 35.6 10.8 42.6 20 42.6C27.2 42.6 32.8 38.4 34.4 31.8H21.5V25.2H41.5V28.4C41.5 41.2 32.5 49.4 19.6 49.4C7.2 49.4 -0.5 40.4 0 26.2C0.4 13.8 9.4 3.6 21.8 3.2C27.4 3 32.2 5.2 35.8 8.8L31 15Z"
        fill={gColor}
        transform="translate(4 2)"
      />
      {/* Stylized S swoop */}
      <path
        d="M46.5 11.5C41.5 10.5 36.2 12.2 33.8 16.5C31.2 21 33.8 25.4 39.2 27.6C44.8 29.8 47.4 33.4 45.2 38.2C43 43 36.2 45.4 29.5 44.2L27.2 49.4C35.8 51.8 46.8 49.6 51.4 41.2C55.4 34 51.8 26.6 44.8 23.8C39.6 21.8 38.2 18.8 39.6 16.4C41.2 13.8 44.8 13.4 48.2 14.8L46.5 11.5Z"
        fill={sColor}
        transform="translate(2 1)"
      />
      {/* Rising spark above S */}
      <path
        d="M52 2 L53.6 6.4 L58 8 L53.6 9.6 L52 14 L50.4 9.6 L46 8 L50.4 6.4 Z"
        fill={sparkColor}
      />
    </svg>
  );
};
