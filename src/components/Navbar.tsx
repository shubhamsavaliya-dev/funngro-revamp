import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { FunngroLogo } from './FunngroLogo';

export type ActivePage = 'about' | 'platform';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onOpenDownload: () => void;
}

const NAV_ITEMS: { id: ActivePage; label: string; shortLabel: string }[] = [
  { id: 'about', label: 'About & Impact', shortLabel: 'About' },
  { id: 'platform', label: 'Platform & Team', shortLabel: 'Platform' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onOpenDownload,
}) => {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="glass-nav pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 sm:px-5"
      >
        {/* Left: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="group flex items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
          aria-label="Funngro Home"
        >
          <FunngroLogo variant="dark" />
        </button>

        {/* Center: 2-Page Switcher Pill with layoutId active indicator */}
        <div
          role="tablist"
          aria-label="Pages"
          className="relative flex items-center rounded-full bg-[#F1F5F9] p-1 border border-[#E2E8F0]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs sm:px-5 sm:py-2 sm:text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                  isActive
                    ? 'text-[#0B132B]'
                    : 'text-slate-600 hover:text-[#0B132B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-slate-200/80"
                  />
                )}
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Primary App CTA */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={onOpenDownload}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#10B981] px-3.5 py-2 text-xs sm:px-4 sm:py-2.5 sm:text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-colors hover:bg-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B]"
        >
          <Download className="h-3.5 w-3.5 sm:hidden" />
          <span>Get the App</span>
          <ArrowUpRight className="hidden h-4 w-4 sm:inline" />
        </motion.button>
      </nav>
    </header>
  );
};
