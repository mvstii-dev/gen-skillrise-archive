import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { CURRICULUM_PDF_URL } from '../data/curriculum';
import { PARTNER_LOGOS } from '../data/partners';
import { StateId } from '../types/archive';
import { BrandMark } from './BrandMark';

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

const SPONSOR_LOGOS = PARTNER_LOGOS.filter((l) => !l.isOrganiser);

export const Header: React.FC<HeaderProps> = ({ activeView, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: TopView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#D9DFE7] no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Organiser & sponsor logos */}
        <div className="flex items-center gap-3 shrink-0 min-w-0">
          <button
            onClick={() => handleNav('home')}
            className="inline-flex items-center gap-2 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BrandMark className="w-7 h-6 sm:w-8 sm:h-7 shrink-0" />
            <span className="font-sans text-[15px] sm:text-base font-bold tracking-[0.04em] text-[#132645]">
              GEN SKILLRISE
            </span>
          </button>

          <span
            aria-hidden="true"
            className="hidden sm:block h-5 w-px bg-[#D9DFE7] shrink-0"
          />

          <div
            aria-label="Programme sponsors and partners"
            className="hidden sm:flex items-center gap-2.5 shrink-0"
          >
            {SPONSOR_LOGOS.map((logo) => (
              <img
                key={logo.id}
                src={logo.src}
                alt={logo.alt}
                title={logo.label}
                referrerPolicy="no-referrer"
                className={`h-6 w-auto object-contain object-center select-none ${
                  logo.blendMultiply ? 'mix-blend-multiply' : ''
                }`}
              />
            ))}
          </div>
        </div>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative py-5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-[#132645]' : 'text-[#596578] hover:text-[#132645]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[2px] transition-opacity duration-200 ${
                    isActive ? 'bg-[#F26513] opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CURRICULUM_PDF_URL}
            download="GEN_SKILLRISE_Regional_Vocational_Training_Curriculum.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 lg:px-4 py-2 bg-[#132645] text-white text-xs font-medium hover:bg-[#F26513] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Curriculum PDF</span>
          </a>

          <a
            href={CURRICULUM_PDF_URL}
            download="GEN_SKILLRISE_Regional_Vocational_Training_Curriculum.pdf"
            aria-label="Download Curriculum PDF"
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 bg-[#132645] text-white hover:bg-[#F26513] transition-colors"
          >
            <Download className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#D9DFE7] text-[#132645] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#D9DFE7] bg-white px-4 py-3">
          <nav className="flex flex-col divide-y divide-[#E7ECF2]" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`py-3 text-left text-sm font-medium flex items-center justify-between cursor-pointer ${
                    isActive ? 'text-[#F26513]' : 'text-[#1E242E]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-mono">Current</span>}
                </button>
              );
            })}
          </nav>

          {/* Compact mobile sponsor logos inside menu */}
          <div className="pt-3 mt-2 border-t border-[#E7ECF2] flex items-center gap-4">
            {SPONSOR_LOGOS.map((logo) => (
              <img
                key={logo.id}
                src={logo.src}
                alt={logo.alt}
                referrerPolicy="no-referrer"
                className={`h-7 w-auto object-contain select-none ${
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
