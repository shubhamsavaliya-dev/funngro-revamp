import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Smartphone, Sparkles } from 'lucide-react';

interface ClosingBannerProps {
  onOpenDownload: () => void;
}

export const ClosingBanner: React.FC<ClosingBannerProps> = ({ onOpenDownload }) => {
  return (
    <section className="bg-white pb-16 pt-6 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mesh-gradient-dark relative overflow-hidden rounded-3xl p-8 text-white shadow-2xl sm:p-12 lg:p-14"
        >
          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#34D399] ring-1 ring-white/15">
                <Sparkles className="h-3.5 w-3.5" />
                Ready in 2 Minutes
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Turn your skills into your first paycheck with Funngro.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Join 50 Lakh+ Teenlancers and 4,000+ forward-thinking companies building India’s
                next-generation workforce.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenDownload}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#10B981] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-950/40 transition-colors hover:bg-[#059669]"
              >
                <Smartphone className="h-4 w-4" />
                <span>Google Play &amp; App Store</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenDownload}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <span>Scan QR Code</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
