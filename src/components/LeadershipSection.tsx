import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { LEADERS } from '../data/funngroData';

export const LeadershipSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#10B981]">
            Leadership &amp; Vision
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B132B] sm:text-4xl">
            Guided by Builders Who Believe in Youth Potential
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Combining decades of financial leadership and product engineering to create India’s
            safest teen-first freelance infrastructure.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {LEADERS.map((leader, idx) => (
            <motion.div
              key={leader.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="group bento-card flex flex-col justify-between p-6 sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* Minimalist Editorial Portrait Frame with Grayscale-to-Color hover transition */}
                    <div
                      className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${leader.accentColor} grayscale transition-all duration-300 group-hover:grayscale-0 shadow-md`}
                    >
                      <svg
                        viewBox="0 0 64 64"
                        className="absolute inset-0 h-full w-full opacity-25"
                        aria-hidden="true"
                      >
                        <circle cx="32" cy="22" r="11" fill="#FFFFFF" />
                        <path d="M12 58c0-11 9-18 20-18s20 7 20 18" fill="#FFFFFF" />
                      </svg>
                      <span className="relative z-10 font-display text-lg font-extrabold tracking-wide text-white">
                        {leader.initials}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B132B]">
                        {leader.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#10B981]">{leader.role}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{leader.credentials}</p>
                    </div>
                  </div>

                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FAFAFC] text-slate-500 transition-colors hover:border-[#0B132B] hover:bg-[#0B132B] hover:text-white"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                  </a>
                </div>

                {/* Vision Quote */}
                <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#FAFAFC] p-5">
                  <Quote className="h-4 w-4 text-[#10B981]" />
                  <p className="mt-2 text-sm italic leading-relaxed text-[#0B132B]">
                    “{leader.quote}”
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600">{leader.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
