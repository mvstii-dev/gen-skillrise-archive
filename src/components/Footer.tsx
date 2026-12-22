import React from 'react';
import { Download } from 'lucide-react';
import { CURRICULUM_PDF_URL, OFFICIAL_PROGRAMME } from '../data/curriculum';
import { BrandMark } from './BrandMark';
import { TopView } from './Header';
import { PartnersStrip } from './PartnersStrip';

interface FooterProps {
  onNavigate: (view: TopView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#132645] text-white no-print">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-white/15">
          <div className="flex items-center gap-3">
            <BrandMark variant="light" className="w-9 h-8 shrink-0" />
            <div>
              <p className="font-sans text-sm font-bold tracking-[0.04em]">
                {OFFICIAL_PROGRAMME.organisation}
              </p>
              <p className="text-xs text-white/70 mt-0.5">{OFFICIAL_PROGRAMME.motto}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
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
              download="GEN_SKILLRISE_Regional_Vocational_Training_Curriculum.pdf"
              className="inline-flex items-center gap-1.5 text-[#FF8F4C] hover:text-white transition-colors font-medium"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Curriculum PDF</span>
            </a>
          </div>
        </div>

        {/* Consistent Partner & Sponsor Recognition */}
        <div className="py-5 border-b border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-white/65 shrink-0">
            Organiser &amp; Supporting Partners
          </span>
          <PartnersStrip variant="footer" />
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/65">
          <p className="break-words">
            {OFFICIAL_PROGRAMME.contact.email} · {OFFICIAL_PROGRAMME.contact.phone}
          </p>
          <p>{OFFICIAL_PROGRAMME.contact.address}</p>
        </div>
      </div>
    </footer>
  );
};
