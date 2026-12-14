import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { FAQS } from '../data/funngroData';

export const FaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <section className="border-t border-[#E2E8F0] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-bold text-[#065F46]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#10B981]" />
            Questions Answered
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl">
            Safety, Payouts &amp; Onboarding FAQ
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Clear answers for Teenlancers, parents, and hiring companies.
          </p>
        </div>

        <div className="mt-10 space-y-3.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#10B981]/50 bg-[#FAFAFC] shadow-sm'
                    : 'border-[#E2E8F0] bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="hidden rounded-lg bg-[#D1FAE5] px-2.5 py-0.5 text-[11px] font-bold text-[#065F46] sm:inline-block">
                      {faq.tag}
                    </span>
                    <span className="font-display text-sm font-bold text-[#0B132B] sm:text-base">
                      {faq.question}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white border border-[#E2E8F0] text-slate-500"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E2E8F0]/70 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-slate-600 sm:px-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
