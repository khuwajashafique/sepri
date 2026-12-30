import { AppView } from '../types/thinktank';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0B1F33] text-white/90 mt-0">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-serif text-[1.45rem] font-semibold text-white tracking-tight">
            Sindh Economic Policy Institute
          </p>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-white/70 max-w-md">
            Independent, non-partisan economic research advancing evidence-based growth policy,
            fiscal federalism, and regional competitiveness across Pakistan and Sindh.
          </p>
          <p className="mt-5 text-[0.8125rem] text-white/55">
            Karachi · Hyderabad · Islamabad
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-[0.8125rem] font-semibold text-white mb-4">Institute</p>
          <ul className="space-y-2.5 text-[0.875rem] text-white/70">
            <li>
              <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                Overview
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('research')} className="hover:text-white transition-colors">
                Research Library
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('indicators')} className="hover:text-white transition-colors">
                Economic Indicators
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('policy')} className="hover:text-white transition-colors">
                Policy Agenda
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-[0.8125rem] font-semibold text-white mb-4">Engagement</p>
          <ul className="space-y-2.5 text-[0.875rem] text-white/70">
            <li>
              <button type="button" onClick={() => onNavigate('events')} className="hover:text-white transition-colors">
                Events &amp; Forums
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                Scholars &amp; Mandate
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('editorial')} className="hover:text-white transition-colors">
                Editorial Desk
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="text-[0.8125rem] font-semibold text-white mb-4">Reference Data Partners</p>
          <p className="text-[0.8125rem] leading-relaxed text-white/60">
            Pakistan Bureau of Statistics (PBS), State Bank of Pakistan (SBP), Sindh Revenue Board
            (SRB), Sindh Finance Department, 2023 National Census, and World Bank Development
            Updates.
          </p>
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[0.75rem] text-white/55">
          <span>© 2026 Sindh Economic Policy Institute. All rights reserved.</span>
          <span>Fiscal reporting follows Pakistan FY (July 1 – June 30).</span>
        </div>
      </div>
    </footer>
  );
}
