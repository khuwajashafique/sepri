import { AppView } from '../types/thinktank';

interface FooterProps {
  onNavigate: (view: AppView) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#111C24] text-white/85">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-serif text-[1.4rem] font-semibold text-white tracking-tight">
            Sindh Economic Policy Research Institute
          </p>
          <p className="mt-3 text-[0.9rem] leading-relaxed text-white/70 max-w-md">
            An independent, impact-driven economic research institution deepening the culture of
            evidence across public and private decision-making in Pakistan and Sindh.
          </p>
          <p className="mt-5 text-[0.8125rem] text-white/55">
            Karachi · Hyderabad · Islamabad
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="text-[0.8125rem] font-semibold text-white mb-4">Who We Are</p>
          <ul className="space-y-2.5 text-[0.875rem] text-white/70">
            <li>
              <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                Home
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                About Us
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('editorial')} className="hover:text-white transition-colors">
                Editorial Desk
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="text-[0.8125rem] font-semibold text-white mb-4">What We Do</p>
          <ul className="space-y-2.5 text-[0.875rem] text-white/70">
            <li>
              <button type="button" onClick={() => onNavigate('research')} className="hover:text-white transition-colors">
                Research
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('indicators')} className="hover:text-white transition-colors">
                Analytics
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('policy')} className="hover:text-white transition-colors">
                Policy Advisory
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('events')} className="hover:text-white transition-colors">
                Learning Hub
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

      <div className="border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[0.75rem] text-white/55">
          <span>© 2026 Sindh Economic Policy Research Institute. All rights reserved.</span>
          <span>Fiscal calendar follows Pakistan FY (July 1 – June 30).</span>
        </div>
      </div>
    </footer>
  );
}
