import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface BentoGridProps {
  onExplorePlatform: () => void;
}

const MILESTONES = [
  { label: 'Week 1', title: 'Skill Test Passed', amount: '₹0 → Verified', height: '32%' },
  { label: 'Week 3', title: 'First Reel Gig', amount: '₹2,500 Earned', height: '55%' },
  { label: 'Month 2', title: '3 Brand Projects', amount: '₹9,800 Earned', height: '78%' },
  { label: 'Month 4', title: 'Top Teenlancer', amount: '₹24,000+ Total', height: '100%' },
];

export const BentoGrid: React.FC<BentoGridProps> = ({ onExplorePlatform }) => {
  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState(3);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-bold text-[#065F46]">
            Why Funngro
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl">
            Built for real financial literacy, not busywork.
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Every workflow is designed around safety, practical learning, and transparent payouts
            that parents trust and teenagers love.
          </p>
        </motion.div>

        {/* 4-Card Asymmetric Bento Layout */}
        <div className="mt-10 grid gap-6 md:grid-cols-6">
          {/* Card 1 (Large - 4 cols): Financial Independence Early */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4 }}
            className="bento-card flex flex-col justify-between p-6 sm:p-8 md:col-span-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-md">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#059669]">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#0B132B] sm:text-2xl">
                  Financial Independence Early
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Teens move from zero work history to earning their first verified paycheck—learning
                  how to price skills, save, and manage money responsibly.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#FAFAFC] px-4 py-2.5 text-right">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Selected Milestone
                </p>
                <p className="font-display text-sm font-bold text-[#10B981]">
                  {MILESTONES[activeMilestoneIdx].amount}
                </p>
              </div>
            </div>

            {/* Interactive Mini-Chart */}
            <div className="mt-7 rounded-2xl border border-[#E2E8F0] bg-[#FAFAFC] p-4 sm:p-5">
              <div className="grid grid-cols-4 items-end gap-3 h-36">
                {MILESTONES.map((item, idx) => {
                  const isActive = idx === activeMilestoneIdx;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveMilestoneIdx(idx)}
                      className="group flex h-full cursor-pointer flex-col justify-end text-left focus:outline-none"
                    >
                      <div className="relative flex w-full flex-1 items-end">
                        <motion.div
                          initial={{ scaleY: 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.5, delay: idx * 0.08 }}
                          style={{ height: item.height, transformOrigin: 'bottom' }}
                          className={`w-full rounded-t-xl transition-colors ${
                            isActive
                              ? 'bg-gradient-to-t from-[#10B981] to-[#34D399]'
                              : 'bg-slate-200 group-hover:bg-emerald-200'
                          }`}
                        />
                      </div>
                      <p
                        className={`mt-2.5 text-[11px] font-bold ${
                          isActive ? 'text-[#0B132B]' : 'text-slate-500'
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="hidden text-[10px] text-slate-500 sm:block truncate">
                        {item.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Card 2 (2 cols): Real Companies, Real Work */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="bento-card flex flex-col justify-between p-6 sm:p-7 md:col-span-2"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B132B] text-[#34D399]">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0B132B]">
                Real Companies, Real Work
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                No dummy assignments. Teens collaborate directly with verified startup founders and
                brand managers on live deliverables.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              {['D2C Consumer Brands', 'SaaS & FinTech Startups', 'Media & Creator Studios'].map(
                (sector) => (
                  <div
                    key={sector}
                    className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#FAFAFC] px-3.5 py-2.5 text-xs font-semibold text-[#0B132B]"
                  >
                    <span>{sector}</span>
                    <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                  </div>
                )
              )}
            </div>
          </motion.div>

          {/* Card 3 (2 cols): Parental Trust & Safety */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bento-card flex flex-col justify-between p-6 sm:p-7 md:col-span-2"
          >
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#059669]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0B132B]">
                Parental Trust &amp; Safety
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                100% monitored project workspaces, mandatory company KYC, and verified escrow
                payouts keep safety non-negotiable.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#10B981]/25 bg-[#D1FAE5]/30 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#065F46]">
                <Lock className="h-4 w-4" />
                <span>Teen-First Safety Protocol</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                Guardian approval &amp; zero off-platform contact sharing required.
              </p>
            </div>
          </motion.div>

          {/* Card 4 (Wide - 4 cols): Shark Tank India Backed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="bento-card mesh-gradient-dark relative overflow-hidden p-6 text-white sm:p-8 md:col-span-4"
          >
            <div className="relative z-10 flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-lg">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#34D399] ring-1 ring-white/15">
                  <Sparkles className="h-3.5 w-3.5" />
                  Shark Tank India Backed
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                  A national mission to make Indian youth future-ready.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Validated on Shark Tank India and trusted by over 50 Lakh Teenlancers, Funngro
                  bridges India’s classroom-to-career gap years before college graduation.
                </p>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onExplorePlatform}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-2xl bg-[#10B981] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/40 transition-colors hover:bg-[#059669]"
              >
                <span>See How It Works</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
