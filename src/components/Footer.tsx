import React from 'react';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { FunngroLogo } from './FunngroLogo';
import { ActivePage } from './Navbar';

interface FooterProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  onOpenDownload: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  activePage,
  onNavigate,
  onOpenDownload,
}) => {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="max-w-sm">
            <FunngroLogo variant="dark" />
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              India’s trusted platform empowering teenagers (14–22) to earn real money, build
              verified portfolios, and work with forward-thinking companies.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5]/70 px-3 py-1 text-xs font-semibold text-[#065F46]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
              Parent-Approved & Escrow Protected
            </div>
          </div>

          {/* 2-Page Navigation & App Trigger */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Explore Funngro
              </p>
              <ul className="mt-3 flex flex-col gap-2.5 text-sm font-medium">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className={`cursor-pointer transition-colors ${
                      activePage === 'about'
                        ? 'text-[#10B981] font-semibold'
                        : 'text-[#0B132B] hover:text-[#10B981]'
                    }`}
                  >
                    About & Impact
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('platform')}
                    className={`cursor-pointer transition-colors ${
                      activePage === 'platform'
                        ? 'text-[#10B981] font-semibold'
                        : 'text-[#0B132B] hover:text-[#10B981]'
                    }`}
                  >
                    Platform & Team
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Get Started
              </p>
              <ul className="mt-3 flex flex-col gap-2.5 text-sm font-medium">
                <li>
                  <button
                    type="button"
                    onClick={onOpenDownload}
                    className="inline-flex cursor-pointer items-center gap-1 text-[#0B132B] transition-colors hover:text-[#10B981]"
                  >
                    Download Mobile App
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenDownload}
                    className="inline-flex cursor-pointer items-center gap-1 text-[#0B132B] transition-colors hover:text-[#10B981]"
                  >
                    Hire Teen Talent
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Funngro (Wishbanc Technologies Pvt. Ltd.). All rights reserved.</p>
          <p className="font-medium text-slate-600">
            Crafted for India’s 50L+ Teenlancers & 4,000+ Partner Brands
          </p>
        </div>
      </div>
    </footer>
  );
};
