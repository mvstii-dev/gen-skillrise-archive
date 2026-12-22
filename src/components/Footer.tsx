import React from 'react';
import { Download } from 'lucide-react';
import { CURRICULUM_PDF_URL, OFFICIAL_PROGRAMME } from '../data/curriculum';
import { SPONSOR_IDENTITY } from '../data/sponsorAssets';
import { TopView } from './Header';
import { PartnersStrip } from './PartnersStrip';

interface FooterProps {
  onNavigate: (view: TopView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0B2246] text-white no-print">
      {/* Banner-matched top accent bar */}
      <div aria-hidden="true" className="h-[3px] w-full flex">
        <span className="flex-1 bg-[#00843D]" />
        <span className="w-24 sm:w-40 bg-[#F2C200]" />
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/15">
          <div className="max-w-lg">
            <p className="font-sans text-sm sm:text-base font-bold tracking-[0.02em] text-white">
              {SPONSOR_IDENTITY.chapterFull}
            </p>
            <p className="text-xs text-white/75 mt-1">
              {SPONSOR_IDENTITY.sponsorshipStatement}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80 shrink-0">
            {(['home', 'sokoto', 'kebbi', 'zamfara'] as TopView[]).map((view) => (
              <button
                key={view}
                onClick={() => onNavigate(view)}
                className="capitalize hover:text-white transition-colors cursor-pointer"
              >
                {view}
              </button>
            ))}
            <a
              href={CURRICULUM_PDF_URL}
              download="Regional_Vocational_Training_Curriculum.pdf"
              className="inline-flex items-center gap-1.5 text-[#F2C200] hover:text-white transition-colors font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Curriculum PDF</span>
            </a>
          </div>
        </div>

        <div className="py-5 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/65 shrink-0">
            Sponsors &amp; Partners
          </span>
          <PartnersStrip variant="footer" />
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/65">
          <p className="break-words">
            {SPONSOR_IDENTITY.programmeTitle} · Sokoto, Kebbi &amp; Zamfara States
          </p>
          <p>{OFFICIAL_PROGRAMME.contact.address}</p>
        </div>
      </div>
    </footer>
  );
};
