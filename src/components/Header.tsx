import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppView } from '../types/thinktank';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenEditorial: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'about', label: 'About Us' },
  { id: 'research', label: 'Research' },
  { id: 'indicators', label: 'Analytics' },
  { id: 'policy', label: 'Advisory' },
  { id: 'events', label: 'Learning Hub' },
];

export default function Header({ activeView, onNavigate, onOpenEditorial }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E5E1]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean single-line brand lockup */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-[0.9rem] sm:text-[1.02rem] lg:text-[1.15rem] font-semibold tracking-tight text-[#111C24] whitespace-nowrap shrink-0 hover:text-[#0E5A52] transition-colors"
        >
          Sindh Economic Policy Research Institute
        </button>

        {/* Zone 2: 5 concise single-line CERP-inspired links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center md:gap-4 lg:gap-7 text-[0.84375rem] lg:text-[0.875rem] font-medium text-[#37454F]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`py-1.5 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                  isActive
                    ? 'text-[#0E5A52] border-[#0E5A52] font-semibold'
                    : 'border-transparent hover:text-[#0E5A52] hover:border-[#C9CFC9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenEditorial();
              setMobileOpen(false);
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[0.8125rem] font-semibold text-white bg-[#0E5A52] hover:bg-[#09423C] transition-colors whitespace-nowrap shrink-0"
          >
            Editorial Desk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#111C24] border border-[#E2E5E1] bg-white hover:bg-[#F5F6F4] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E5E1] bg-white px-5 py-4 shadow-md">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#EAECE8]">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className={`py-3 text-left text-[0.9375rem] font-medium ${
                activeView === 'home' ? 'text-[#0E5A52] font-semibold' : 'text-[#37454F]'
              }`}
            >
              Home
            </button>
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`py-3 text-left text-[0.9375rem] font-medium ${
                    isActive ? 'text-[#0E5A52] font-semibold' : 'text-[#37454F]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => {
              onOpenEditorial();
              setMobileOpen(false);
            }}
            className="mt-4 w-full py-2.5 text-center text-[0.875rem] font-semibold text-white bg-[#0E5A52] hover:bg-[#09423C] transition-colors"
          >
            Editorial Desk
          </button>
        </div>
      )}
    </header>
  );
}
