import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
} from 'lucide-react';

interface HeroProps {
  onStartTeen: () => void;
  onHireTalent: () => void;
}

const LIVE_GIGS = [
  {
    id: 'reels',
    title: 'Social Media Reels',
    brand: 'D2C Skincare Brand',
    payout: '₹2,500 Earned',
    status: 'Paid via Escrow',
    teen: 'Aarav S., 17 • Pune',
    icon: Video,
  },
  {
    id: 'ui',
    title: 'Landing Page Redesign',
    brand: 'FinTech Seed Startup',
    payout: '₹8,500 Escrowed',
    status: 'Milestone Approved',
    teen: 'Ananya M., 19 • Bengaluru',
    icon: Briefcase,
  },
  {
    id: 'research',
    title: 'Gen-Z Product Audit',
    brand: 'EdTech App Team',
    payout: '₹3,200 Earned',
    status: 'Certificate Issued',
    teen: 'Rohan K., 16 • Delhi',
    icon: TrendingUp,
  },
];

export const Hero: React.FC<HeroProps> = ({ onStartTeen, onHireTalent }) => {
  const [selectedGigId, setSelectedGigId] = useState<string>('reels');
  const activeGig = LIVE_GIGS.find((g) => g.id === selectedGigId) ?? LIVE_GIGS[0];

  return (
    <section className="mesh-gradient-hero relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Shark Tank India Shimmer Badge */}
            <div className="shimmer-badge inline-flex items-center gap-2 rounded-full border border-[#10B981]/30 bg-[#D1FAE5]/75 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#065F46] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" />
              <span>As Seen on Shark Tank India 🦈</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-[#0B132B] sm:text-5xl lg:text-[3.35rem]">
              Empowering Smart Teens to{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#059669] bg-clip-text text-transparent">
                Earn, Learn &amp; Build
              </span>{' '}
              Real Careers.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Funngro bridges ambitious teenagers (ages 14–22) with forward-thinking companies for
              real-world paid freelance projects.
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onStartTeen}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl bg-[#10B981] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-colors hover:bg-[#059669] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B132B]"
              >
                <span>Start as a Teenlancer</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onHireTalent}
                className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-[#CBD5E1] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#0B132B] shadow-xs transition-colors hover:border-[#0B132B] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                <span>Hire Teen Talent</span>
              </motion.button>
            </div>

            {/* Micro Trust Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                Parent-Verified Profiles
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                100% Milestone Escrow
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-[#10B981]" />
                Zero Joining Fees
              </span>
            </div>
          </motion.div>

          {/* Right Interactive Floating UI Mockup Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Top Floating Stat Pill */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card absolute -top-5 right-2 z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 shadow-lg sm:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D1FAE5] text-[#059669]">
                  <IndianRupee className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Weekly Teen Payouts
                  </p>
                  <p className="font-display text-sm font-bold text-[#0B132B]">
                    ₹18.4L+ Disbursed
                  </p>
                </div>
              </motion.div>

              {/* Main Interactive Dashboard Card */}
              <div className="relative z-10 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-6">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B132B] text-[#34D399]">
                      <BadgeCheck className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#0B132B]">
                        Live Teenlancer Feed
                      </p>
                      <p className="text-xs text-slate-500">
                        Click a project to inspect verified payout
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5] px-2.5 py-1 text-[11px] font-bold text-[#065F46]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                    Verified
                  </span>
                </div>

                {/* Active Highlight Card */}
                <div className="mt-4 rounded-2xl border border-[#10B981]/25 bg-gradient-to-br from-[#FAFAFC] to-[#D1FAE5]/35 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#059669]">
                        {activeGig.status}
                      </span>
                      <h2 className="mt-1 font-display text-lg font-bold text-[#0B132B]">
                        {activeGig.title} — {activeGig.payout}
                      </h2>
                      <p className="mt-1 text-xs text-slate-600">
                        {activeGig.teen} • {activeGig.brand}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10B981] text-white shadow-sm">
                      <activeGig.icon className="h-5 w-5" />
                    </span>
                  </div>
                </div>

                {/* Interactive Selectable Gig Rows */}
                <div className="mt-3.5 space-y-2">
                  {LIVE_GIGS.map((gig) => {
                    const Icon = gig.icon;
                    const isSelected = gig.id === activeGig.id;
                    return (
                      <motion.button
                        key={gig.id}
                        type="button"
                        whileTap={{ scale: 0.99 }}
                        onClick={() => setSelectedGigId(gig.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                          isSelected
                            ? 'border-[#10B981] bg-[#D1FAE5]/25 shadow-xs'
                            : 'border-[#E2E8F0] bg-white hover:border-slate-300 hover:bg-slate-50/70'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                              isSelected
                                ? 'bg-[#10B981] text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-xs font-semibold text-[#0B132B]">{gig.title}</p>
                            <p className="text-[11px] text-slate-500">{gig.brand}</p>
                          </div>
                        </div>
                        <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-[#0B132B]">
                          {gig.payout}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Left Floating Verification Pill */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-card absolute -bottom-5 -left-2 z-20 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 shadow-lg sm:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B132B] text-[#34D399]">
                  <ShieldCheck className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#0B132B]">4,000+ Verified Brands</p>
                  <p className="text-[11px] text-slate-500">Avg. payout release &lt; 24 hrs</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
