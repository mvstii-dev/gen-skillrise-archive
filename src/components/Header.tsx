import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { CURRICULUM_PDF_URL } from '../data/curriculum';
import { PARTNER_LOGOS } from '../data/partners';
import { SPONSOR_IDENTITY } from '../data/sponsorAssets';
import { StateId } from '../types/archive';

export type TopView = 'home' | StateId;

interface HeaderProps {
  activeView: TopView;
  onNavigate: (view: TopView) => void;
}

const NAV_ITEMS: { id: TopView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'sokoto', label: 'Sokoto' },
  { id: 'kebbi', label: 'Kebbi' },
  { id: 'zamfara', label: 'Zamfara' },
];

export const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: TopView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D9DFE7] no-print">
      {/* Subtle banner-inspired institutional top rule (Navy · Green · Gold) */}
      <div aria-hidden="true" className="h-[3px] w-full flex">
        <span className="flex-1 bg-[#0B2246]" />
        <span className="w-24 sm:w-40 bg-[#00843D]" />
        <span className="w-12 sm:w-20 bg-[#F2C200]" />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Ahmad Yari Grassroot Industrialization Programme – Sokoto Chapter */}
        <button
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 sm:gap-3 text-left shrink min-w-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#00843D]"
          aria-label={SPONSOR_IDENTITY.chapterFull}
        >
          <span
            aria-hidden="true"
            className="w-[3px] h-7 sm:h-8 bg-gradient-to-b from-[#00843D] via-[#00843D] to-[#E5B200] shrink-0"
          />
          <span className="flex flex-col leading-tight min-w-0">
            <span className="font-sans text-[12px] sm:text-[13px] lg:text-sm font-bold tracking-[0.015em] text-[#0B2246] truncate">
              <span className="hidden lg:inline">{SPONSOR_IDENTITY.chapterTitle}</span>
              <span className="hidden sm:inline lg:hidden">Ahmad Yari Industrialization Programme</span>
              <span className="sm:hidden">Ahmad Yari Programme</span>
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.08em] uppercase text-[#00843D] whitespace-nowrap">
              {SPONSOR_IDENTITY.chapterSub}
            </span>
          </span>
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7 shrink-0">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#0B2246]' : 'text-[#596578] hover:text-[#0B2246]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] transition-opacity duration-200 ${
                    isActive ? 'bg-[#00843D] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary curriculum download action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CURRICULUM_PDF_URL}
            download="Regional_Vocational_Training_Curriculum.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 lg:px-4 py-2 bg-[#0B2246] text-white text-xs font-medium hover:bg-[#00843D] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Curriculum PDF</span>
          </a>

          <a
            href={CURRICULUM_PDF_URL}
            download="Regional_Vocational_Training_Curriculum.pdf"
            aria-label="Download Curriculum PDF"
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 bg-[#0B2246] text-white hover:bg-[#00843D] transition-colors"
          >
            <Download className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D9DFE7] text-[#0B2246] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#D9DFE7] bg-white px-4 py-3">
          <p className="text-[11px] font-medium text-[#596578] pb-2 border-b border-[#E7ECF2]">
            {SPONSOR_IDENTITY.chapterFull}
          </p>
          <nav className="flex flex-col divide-y divide-[#E7ECF2]" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`py-3 text-left text-sm font-medium flex items-center justify-between cursor-pointer ${
                    isActive ? 'text-[#00843D]' : 'text-[#1E242E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-mono">Current</span>}
                </button>
              );
            })}
          </nav>

          {/* Sponsor and supporting partner logos inside mobile menu */}
          <div className="pt-3 mt-2 border-t border-[#E7ECF2] flex flex-wrap items-center gap-4">
            {PARTNER_LOGOS.map((logo) => (
              <img
                key={logo.id}
                src={logo.src}
                alt={logo.alt}
                referrerPolicy="no-referrer"
                className={`${
                  logo.id === 'gen-skillrise' ? 'h-8' : 'h-7'
                } w-auto object-contain select-none ${
                  logo.blendMultiply ? 'mix-blend-multiply' : ''
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
