import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { Award } from 'lucide-react';
import { IMPACT_METRICS, MEDIA_PARTNERS } from '../data/funngroData';

interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
}

const AnimatedCounter: React.FC<CounterProps> = ({ target, prefix = '', suffix = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, target]);

  const formatted =
    target >= 1000 ? displayValue.toLocaleString('en-IN') : displayValue.toString();

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const ImpactStrip: React.FC = () => {
  return (
    <section className="border-y border-[#E2E8F0] bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Animated Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8"
        >
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#E2E8F0] bg-[#FAFAFC] p-5 transition-shadow hover:shadow-md"
            >
              <p className="font-display text-3xl font-extrabold text-[#0B132B] sm:text-4xl">
                <AnimatedCounter
                  target={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#10B981]">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{metric.sublabel}</p>
            </div>
          ))}
        </motion.div>

        {/* Infinite Smooth Media & Partner Marquee */}
        <div className="mt-12">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400">
            Recognized &amp; Featured Across India’s Leading Platforms
          </p>

          <div className="relative mt-5 overflow-hidden">
            {/* Soft edge fades */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

            <div className="animate-marquee gap-4">
              {[...MEDIA_PARTNERS, ...MEDIA_PARTNERS].map((partner, idx) => (
                <div
                  key={`${partner.name}-${idx}`}
                  className="mx-2 inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#E2E8F0] bg-[#FAFAFC] px-5 py-2.5 shadow-2xs"
                >
                  <Award className="h-4 w-4 text-[#10B981]" />
                  <span className="font-display text-sm font-bold text-[#0B132B]">
                    {partner.name}
                  </span>
                  <span className="rounded-full bg-[#D1FAE5] px-2 py-0.5 text-[10px] font-bold text-[#065F46]">
                    {partner.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
