import React from 'react';
import { Sparkles } from 'lucide-react';

interface FunngroLogoProps {
  variant?: 'dark' | 'light';
  showSpark?: boolean;
  className?: string;
}

export const FunngroLogo: React.FC<FunngroLogoProps> = ({
  variant = 'dark',
  showSpark = true,
  className = '',
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B132B]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Crisp vector emblem inspired by Funngro's ascending bars + paper plane */}
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] shadow-sm shadow-emerald-500/25">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Ascending growth bars */}
          <rect x="4" y="9" width="2.5" height="5" rx="1" fill="#D1FAE5" />
          <rect x="8" y="6.5" width="2.5" height="7.5" rx="1" fill="#D1FAE5" />
          <rect x="12" y="4" width="2.5" height="10" rx="1" fill="#FFFFFF" />
          {/* Forward paper-plane arrow */}
          <path
            d="M3.5 16.5L20 11L12.8 20L10.4 16.2L3.5 16.5Z"
            fill="#FFFFFF"
            fillOpacity="0.95"
          />
        </svg>
        {showSpark && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#0B132B] text-[#34D399] ring-2 ring-white">
            <Sparkles className="h-2.5 w-2.5" />
          </span>
        )}
      </div>

      {/* Modern Wordmark */}
      <div className="flex items-baseline">
        <span
          className={`font-display text-xl font-extrabold tracking-tight ${textColor}`}
        >
          Funn
          <span className="relative inline-block">
            g
            <span
              className="absolute -bottom-0.5 left-0.5 right-0.5 h-[2.5px] rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
          </span>
          ro
        </span>
      </div>
    </div>
  );
};
