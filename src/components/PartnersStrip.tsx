import React from 'react';
import { PARTNER_LOGOS, PartnerLogo } from '../data/partners';
import { SPONSOR_IDENTITY } from '../data/sponsorAssets';

interface LogoVisualProps {
  logo: PartnerLogo;
  size: 'strip' | 'compact' | 'showcase' | 'footer';
}

const LogoVisual: React.FC<LogoVisualProps> = ({ logo, size }) => {
  const isWide = logo.id === 'gen-skillrise';
  const imgHeight =
    size === 'footer'
      ? isWide
        ? 'h-8 sm:h-9'
        : 'h-7 sm:h-8'
      : size === 'strip'
      ? isWide
        ? 'h-10 sm:h-11'
        : 'h-9 sm:h-11'
      : size === 'compact'
      ? isWide
        ? 'h-9 sm:h-10'
        : 'h-8 sm:h-9'
      : isWide
      ? 'h-14 sm:h-16'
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
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#00843D] text-center">
            Official Recognition
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B2246] text-center mt-1.5">
            {heading || 'Sponsorship and Supporting Partners'}
          </h2>
          <p className="text-sm text-[#596578] text-center mt-2 mb-8 max-w-xl mx-auto">
            {SPONSOR_IDENTITY.sponsorshipStatement}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 max-w-[1120px] mx-auto">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.id}
                className="bg-white border border-[#E7ECF2] px-4 py-6 sm:py-7 flex flex-col items-center justify-center gap-3 min-h-[144px]"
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
            {heading || 'Sponsors & Partners'}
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
          <div className="min-w-0">
            <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#00843D] block">
              {heading || 'Sponsorship & Partners'}
            </span>
            <p className="text-xs text-[#596578] mt-1">
              {SPONSOR_IDENTITY.sponsorshipStatement}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 sm:gap-7 shrink-0">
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

  // Footer variant: clean white plate so original logo colours stay crisp on deep navy
  return (
    <div className="bg-white px-4 py-3 sm:px-5 sm:py-3.5 w-full sm:w-auto inline-flex flex-wrap items-center justify-center sm:justify-start gap-5 sm:gap-6">
      {PARTNER_LOGOS.map((logo) => (
        <div key={logo.id} className="flex items-center justify-center shrink-0">
          <LogoVisual logo={logo} size="footer" />
        </div>
      ))}
    </div>
  );
};
