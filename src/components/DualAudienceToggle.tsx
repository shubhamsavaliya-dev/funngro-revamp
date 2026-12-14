import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, CheckCircle2, UserCheck } from 'lucide-react';
import { DUAL_AUDIENCE_DATA } from '../data/funngroData';

interface DualAudienceToggleProps {
  onAction: (mode: 'teen' | 'company') => void;
}

export const DualAudienceToggle: React.FC<DualAudienceToggleProps> = ({ onAction }) => {
  const [audience, setAudience] = useState<'teenlancer' | 'company'>('teenlancer');
  const activeContent = DUAL_AUDIENCE_DATA[audience];

  return (
    <section className="border-t border-[#E2E8F0] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Segmented Control */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981]">
              Two-Sided Ecosystem
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl">
              Built for Teens &amp; Companies
            </h2>
          </div>

          {/* Segmented Control */}
          <div
            role="tablist"
            aria-label="Audience toggle"
            className="inline-flex rounded-2xl border border-[#E2E8F0] bg-[#FAFAFC] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={audience === 'teenlancer'}
              onClick={() => setAudience('teenlancer')}
              className={`relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                audience === 'teenlancer' ? 'text-white' : 'text-slate-600 hover:text-[#0B132B]'
              }`}
            >
              {audience === 'teenlancer' && (
                <motion.span
                  layoutId="audience-toggle-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-[#0B132B] shadow-sm"
                />
              )}
              <UserCheck className="h-4 w-4" />
              <span>For Teenlancers</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={audience === 'company'}
              onClick={() => setAudience('company')}
              className={`relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                audience === 'company' ? 'text-white' : 'text-slate-600 hover:text-[#0B132B]'
              }`}
            >
              {audience === 'company' && (
                <motion.span
                  layoutId="audience-toggle-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-[#0B132B] shadow-sm"
                />
              )}
              <Briefcase className="h-4 w-4" />
              <span>For Companies</span>
            </button>
          </div>
        </div>

        {/* Morphing Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={audience}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10"
          >
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E2E8F0] bg-[#FAFAFC] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B132B] sm:text-2xl">
                  {activeContent.headline}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{activeContent.subtext}</p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onAction(audience === 'teenlancer' ? 'teen' : 'company')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl bg-[#10B981] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#059669]"
              >
                <span>
                  {audience === 'teenlancer' ? 'Join as a Teenlancer' : 'Post a Project Brief'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </div>

            {/* 3 Dynamic Benefit Cards */}
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {activeContent.cards.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="bento-card flex flex-col justify-between p-6"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-bold text-[#065F46]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                      {card.metric}
                    </span>
                    <h4 className="mt-4 font-display text-lg font-bold text-[#0B132B]">
                      {card.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
