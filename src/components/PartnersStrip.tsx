import React from 'react';
import { PARTNER_LOGOS, PartnerLogo } from '../data/partners';
import { BrandMark } from './BrandMark';

interface LogoVisualProps {
  logo: PartnerLogo;
  size: 'header' | 'strip' | 'compact' | 'showcase' | 'footer';
}

const LogoVisual: React.FC<LogoVisualProps> = ({ logo, size }) => {
  if (logo.isOrganiser) {
    const markClass =
      size === 'header'
        ? 'w-7 h-6'
        : size === 'footer'
        ? 'w-7 h-6'
        : size === 'strip'
        ? 'w-9 h-8'
        : size === 'compact'
        ? 'w-8 h-7'
        : 'w-12 h-11';
    return (
      <div className="inline-flex items-center gap-2 shrink-0">
        <BrandMark className={markClass} />
        {(size === 'showcase' || size === 'strip' || size === 'compact' || size === 'footer') && (
          <span
            className={`font-sans font-bold tracking-[0.04em] text-[#132645] leading-none whitespace-nowrap ${
              size === 'showcase'
                ? 'text-sm sm:text-base'
                : size === 'strip'
                ? 'text-xs sm:text-sm'
                : 'text-[11px] sm:text-xs'
            }`}
          >
            GEN SKILLRISE
          </span>
        )}
      </div>
    );
  }

  const imgHeight =
    size === 'header'
      ? 'h-6 sm:h-7'
      : size === 'footer'
      ? 'h-7 sm:h-8'
      : size === 'strip'
      ? 'h-9 sm:h-11'
      : size === 'compact'
      ? 'h-8 sm:h-9'
      : 'h-16 sm:h-20';

  return (
    <img
      src={logo.src}
      alt={logo.alt}
      referrerPolicy="no-referrer"
      className={`${imgHeight} w-auto max-w-full object-contain object-center select-none ${
        logo.blendMultiply ? 'mix-blend-multiply' : ''
      }`}
    />
  );
};

interface PartnersStripProps {
  variant: 'showcase' | 'strip' | 'compact' | 'footer';
  heading?: string;
}

export const PartnersStrip: React.FC<PartnersStripProps> = ({ variant, heading }) => {
  if (variant === 'showcase') {
    return (
      <section className="bg-white border-t border-[#D9DFE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#F26513] text-center">
            Official Recognition
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#132645] text-center mt-1.5 mb-7 sm:mb-9">
            {heading || 'Partners and Sponsors'}
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.id}
                className="bg-white border border-[#E7ECF2] px-5 py-7 sm:py-8 flex flex-col items-center justify-center gap-3 min-h-[144px]"
              >
                <div className="flex-1 flex items-center justify-center w-full">
                  <LogoVisual logo={logo} size="showcase" />
                </div>
                <span className="text-[11px] text-[#596578] font-medium text-center">
                  {logo.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'strip') {
    return (
      <div className="bg-white border-b border-[#D9DFE7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#596578] shrink-0">
            {heading || 'Organiser & Partners'}
          </span>
          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            {PARTNER_LOGOS.map((logo) => (
              <div key={logo.id} className="flex items-center justify-center shrink-0">
                <LogoVisual logo={logo} size="strip" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <section className="max-w-[1200px] mx-auto px-4 sm:px-8 pb-9 sm:pb-12">
        <div className="bg-white border border-[#D9DFE7] px-5 py-5 sm:px-6 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#596578] shrink-0">
            {heading || 'Partners & Sponsors'}
          </span>
          <div className="flex flex-wrap items-center gap-5 sm:gap-7">
            {PARTNER_LOGOS.map((logo) => (
              <div key={logo.id} className="flex items-center justify-center shrink-0">
                <LogoVisual logo={logo} size="compact" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Footer variant: clean white plate so original colours and black marks stay crisp on dark navy
  return (
    <div className="bg-white px-4 py-3 sm:px-5 sm:py-3.5 w-full sm:w-auto inline-flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6">
      {PARTNER_LOGOS.map((logo) => (
        <div key={logo.id} className="flex items-center justify-center shrink-0">
          <LogoVisual logo={logo} size="footer" />
        </div>
      ))}
    </div>
  );
};
