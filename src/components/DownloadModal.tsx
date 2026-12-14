import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ShieldCheck, Smartphone, Sparkles, X } from 'lucide-react';
import { FunngroLogo } from './FunngroLogo';

interface DownloadModalProps {
  isOpen: boolean;
  initialMode?: 'teen' | 'company';
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  initialMode = 'teen',
  onClose,
}) => {
  const [mode, setMode] = useState<'teen' | 'company'>(initialMode);
  const [copied, setCopied] = useState(false);

  const shareUrl =
    mode === 'teen'
      ? 'https://funngro.com/app?role=teenlancer'
      : 'https://funngro.com/hire?role=company';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0B132B]/55 backdrop-blur-sm"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white shadow-2xl"
          >
            {/* Top emerald accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#0B132B]" />

            <div className="p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <FunngroLogo variant="dark" showSpark={false} />
                  <h2
                    id="download-modal-title"
                    className="mt-4 font-display text-2xl font-bold text-[#0B132B]"
                  >
                    Start your Funngro journey
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Scan the QR code or download directly on iOS and Android.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close download modal"
                  className="cursor-pointer rounded-xl border border-[#E2E8F0] p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B132B]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Segmented role switch */}
              <div className="mt-6 grid grid-cols-2 rounded-2xl bg-slate-100 p-1 border border-[#E2E8F0]">
                {(['teen', 'company'] as const).map((tab) => {
                  const active = mode === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setMode(tab)}
                      className={`relative z-10 cursor-pointer rounded-xl py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        active ? 'text-[#0B132B]' : 'text-slate-500 hover:text-[#0B132B]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="modal-role-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                          className="absolute inset-0 -z-10 rounded-xl bg-white shadow-sm"
                        />
                      )}
                      {tab === 'teen' ? 'Teenlancer App (14–22)' : 'Company Hiring App'}
                    </button>
                  );
                })}
              </div>

              {/* QR + Store Section */}
              <div className="mt-6 flex flex-col items-center gap-6 rounded-2xl border border-[#E2E8F0] bg-[#FAFAFC] p-5 sm:flex-row">
                {/* Deterministic crisp SVG QR illustration */}
                <div className="shrink-0 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm">
                  <svg
                    width="116"
                    height="116"
                    viewBox="0 0 116 116"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-label="QR Code to download Funngro"
                  >
                    <rect width="116" height="116" rx="8" fill="#FFFFFF" />
                    {/* Top-left finder */}
                    <rect x="8" y="8" width="28" height="28" rx="4" stroke="#0B132B" strokeWidth="5" />
                    <rect x="17" y="17" width="10" height="10" rx="2" fill="#10B981" />
                    {/* Top-right finder */}
                    <rect x="80" y="8" width="28" height="28" rx="4" stroke="#0B132B" strokeWidth="5" />
                    <rect x="89" y="17" width="10" height="10" rx="2" fill="#0B132B" />
                    {/* Bottom-left finder */}
                    <rect x="8" y="80" width="28" height="28" rx="4" stroke="#0B132B" strokeWidth="5" />
                    <rect x="17" y="89" width="10" height="10" rx="2" fill="#0B132B" />
                    {/* Data modules */}
                    <rect x="44" y="10" width="6" height="6" rx="1" fill="#0B132B" />
                    <rect x="54" y="10" width="12" height="6" rx="1" fill="#0B132B" />
                    <rect x="44" y="20" width="6" height="12" rx="1" fill="#0B132B" />
                    <rect x="56" y="24" width="8" height="8" rx="1" fill="#10B981" />
                    <rect x="68" y="18" width="6" height="6" rx="1" fill="#0B132B" />
                    <rect x="10" y="44" width="12" height="6" rx="1" fill="#0B132B" />
                    <rect x="28" y="44" width="8" height="8" rx="1" fill="#0B132B" />
                    <rect x="14" y="56" width="8" height="14" rx="1" fill="#0B132B" />
                    <rect x="28" y="60" width="10" height="6" rx="1" fill="#10B981" />
                    <rect x="46" y="46" width="24" height="24" rx="5" fill="#D1FAE5" stroke="#10B981" strokeWidth="2.5" />
                    <rect x="54" y="54" width="8" height="8" rx="2" fill="#0B132B" />
                    <rect x="78" y="44" width="10" height="6" rx="1" fill="#0B132B" />
                    <rect x="94" y="44" width="12" height="10" rx="1" fill="#0B132B" />
                    <rect x="78" y="58" width="14" height="6" rx="1" fill="#0B132B" />
                    <rect x="98" y="60" width="8" height="12" rx="1" fill="#10B981" />
                    <rect x="44" y="78" width="10" height="8" rx="1" fill="#0B132B" />
                    <rect x="60" y="78" width="12" height="6" rx="1" fill="#0B132B" />
                    <rect x="80" y="78" width="8" height="14" rx="1" fill="#0B132B" />
                    <rect x="94" y="78" width="12" height="8" rx="1" fill="#0B132B" />
                    <rect x="44" y="94" width="14" height="12" rx="1" fill="#0B132B" />
                    <rect x="64" y="92" width="8" height="14" rx="1" fill="#10B981" />
                    <rect x="78" y="98" width="14" height="8" rx="1" fill="#0B132B" />
                    <rect x="98" y="92" width="8" height="14" rx="1" fill="#0B132B" />
                  </svg>
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5] px-2.5 py-1 text-xs font-semibold text-[#065F46]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {mode === 'teen' ? '4.7★ Rating • 50L+ Downloads' : '4,000+ Hiring Brands'}
                  </div>
                  <p className="mt-2.5 text-sm font-medium text-[#0B132B]">
                    {mode === 'teen'
                      ? 'Point your phone camera to install the Funngro Teenlancer app & pass your first skill assessment.'
                      : 'Access the Funngro Company dashboard to post a brief and hire vetted Gen-Z talent in 48 hrs.'}
                  </p>

                  {/* Store Buttons */}
                  <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
                    <a
                      href="https://play.google.com/store"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0B132B] px-3.5 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 active:scale-95"
                    >
                      <Smartphone className="h-4 w-4 text-[#34D399]" />
                      Google Play
                    </a>
                    <a
                      href="https://apps.apple.com"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B132B] transition-transform hover:-translate-y-0.5 active:scale-95"
                    >
                      <Smartphone className="h-4 w-4 text-[#10B981]" />
                      App Store
                    </a>
                  </div>
                </div>
              </div>

              {/* Copy link + trust note */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  <span>100% Free to Join • Parent-Verified Onboarding</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#0B132B] transition-colors hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-500" />
                      Copy Invite Link
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
