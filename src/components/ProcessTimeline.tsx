import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ClipboardCheck, Rocket, UserPlus, Wallet } from 'lucide-react';
import { PROCESS_STEPS } from '../data/funngroData';

const STEP_ICONS = [UserPlus, ClipboardCheck, Rocket, Wallet];

export const ProcessTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="mesh-gradient-hero relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Smooth Page Entry Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#D1FAE5]/75 px-3.5 py-1 text-xs font-bold text-[#065F46]">
            <Award className="h-3.5 w-3.5 text-[#10B981]" />
            End-to-End Vetted Workflow
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-[#0B132B] sm:text-5xl">
            Where Raw Talent Meets{' '}
            <span className="bg-gradient-to-r from-[#10B981] to-[#059669] bg-clip-text text-transparent">
              Real Opportunity.
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            From your very first skill verification to receiving milestone-protected payouts,
            Funngro structures every step so teens build confidence and companies receive
            dependable execution.
          </p>
        </motion.div>

        {/* Interactive 4-Step Process Timeline */}
        <div className="relative mt-14">
          {/* Desktop Animated Progress Track */}
          <div
            className="pointer-events-none absolute left-8 right-8 top-10 hidden h-0.5 bg-[#E2E8F0] lg:block"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left' }}
              className="h-full w-full bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#0B132B]"
            />
          </div>

          {/* Mobile Vertical Progress Line */}
          <div
            className="pointer-events-none absolute bottom-8 left-7 top-8 w-0.5 bg-[#E2E8F0] lg:hidden"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top' }}
              className="h-full w-full bg-gradient-to-b from-[#10B981] to-[#0B132B]"
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx];
              const isActive = activeStep === idx;

              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className={`group relative z-10 flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all sm:p-6 ${
                    isActive
                      ? 'border-[#10B981] bg-white shadow-xl shadow-emerald-950/5'
                      : 'border-[#E2E8F0] bg-white/90 hover:border-emerald-300 hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? 'bg-[#10B981] text-white shadow-sm'
                            : 'bg-[#0B132B] text-[#34D399]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-extrabold tracking-widest text-slate-400">
                        STEP {item.step}
                      </span>
                    </div>

                    <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#10B981]">
                      {item.subtitle}
                    </p>
                    <h2 className="mt-1 font-display text-lg font-bold text-[#0B132B]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5]/70 px-2.5 py-1 text-[11px] font-bold text-[#065F46] self-start">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                    {item.badge}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
