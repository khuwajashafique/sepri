import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AppView } from '../types/thinktank';

interface HeaderProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenEditorial: () => void;
}

const NAV_ITEMS: { id: AppView; label: string }[] = [
  { id: 'research', label: 'Research' },
  { id: 'indicators', label: 'Indicators' },
  { id: 'policy', label: 'Policy Agenda' },
  { id: 'events', label: 'Events' },
  { id: 'about', label: 'About' },
];

export default function Header({ activeView, onNavigate, onOpenEditorial }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E0DDD5]">
      <div className="h-[3px] w-full bg-[#0B1F33]" />
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line authoritative brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-[1.02rem] sm:text-[1.125rem] lg:text-[1.22rem] font-semibold tracking-tight text-[#0B1F33] whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
        >
          Sindh Economic Policy Institute
        </button>

        {/* Zone 2: 5 concise navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center md:gap-5 lg:gap-7 text-[0.84375rem] lg:text-[0.875rem] font-medium text-[#3B4B5C]"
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
                    ? 'text-[#0B1F33] border-[#0D736B] font-semibold'
                    : 'border-transparent hover:text-[#0B1F33] hover:border-[#C5C0B6]'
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
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[0.8125rem] font-medium text-white bg-[#0B1F33] hover:bg-[#14304D] transition-colors whitespace-nowrap shrink-0"
          >
            Editorial Desk
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#0B1F33] border border-[#E0DDD5] bg-white hover:bg-[#F7F6F2] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E0DDD5] bg-white px-5 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#EFEDE7]">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className={`py-3 text-left text-[0.9375rem] font-medium ${
                activeView === 'home' ? 'text-[#0D736B] font-semibold' : 'text-[#334354]'
              }`}
            >
              Overview
            </button>
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`py-3 text-left text-[0.9375rem] font-medium ${
                    isActive ? 'text-[#0D736B] font-semibold' : 'text-[#334354]'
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
            className="mt-4 w-full py-2.5 text-center text-[0.875rem] font-medium text-white bg-[#0B1F33] hover:bg-[#14304D] transition-colors"
          >
            Editorial Desk
          </button>
        </div>
      )}
    </header>
  );
}
