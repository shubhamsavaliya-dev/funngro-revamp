import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, Flame, IndianRupee } from 'lucide-react';
import {
  CategoryFilter,
  PROJECT_CATEGORIES,
  PROJECT_GIGS,
} from '../data/funngroData';

interface CategoryExplorerProps {
  onSelectGig: () => void;
}

export const CategoryExplorer: React.FC<CategoryExplorerProps> = ({ onSelectGig }) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredGigs =
    selectedCategory === 'All'
      ? PROJECT_GIGS
      : PROJECT_GIGS.filter((gig) => gig.category === selectedCategory);

  return (
    <section className="border-t border-[#E2E8F0] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10B981]">
              Live Project Marketplace
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl">
              Explore High-Demand Project Categories
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              Pick a skill track, pass a short assessment, and start applying to verified company
              briefs.
            </p>
          </div>

          {/* Interactive Pill Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter project categories"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative z-10 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'border border-[#E2E8F0] bg-[#FAFAFC] text-slate-600 hover:border-slate-300 hover:text-[#0B132B]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="category-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#0B132B] shadow-sm"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Category Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredGigs.map((gig) => (
              <motion.article
                key={gig.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="bento-card flex flex-col justify-between overflow-hidden p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#FAFAFC] px-2.5 py-1 text-[11px] font-semibold text-slate-500 border border-[#E2E8F0]">
                      {gig.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#D1FAE5] px-2 py-0.5 text-[10px] font-bold text-[#065F46]">
                      <Flame className="h-3 w-3 text-[#10B981]" />
                      {gig.demand}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-[#0B132B]">
                    {gig.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {gig.description}
                  </p>

                  {/* Skill Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {gig.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Payout & Duration Footer */}
                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 font-bold text-[#0B132B]">
                      <IndianRupee className="h-3.5 w-3.5 text-[#10B981]" />
                      <span>{gig.payoutRange.replace('₹', '')}</span>
                    </div>
                    <div className="flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{gig.duration}</span>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={onSelectGig}
                    className="mt-3.5 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#FAFAFC] border border-[#E2E8F0] py-2 text-xs font-bold text-[#0B132B] transition-colors hover:border-[#10B981] hover:bg-[#D1FAE5]/40 hover:text-[#065F46]"
                  >
                    <span>Explore Briefs</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
