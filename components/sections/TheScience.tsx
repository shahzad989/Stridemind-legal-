'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface StatConfig {
  value: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  label: string;
  sublabel?: string;
}

const FALL_STATS: StatConfig[] = [
  {
    value: 1,
    suffix: ' in 4',
    label: 'Older adults fall every year',
    sublabel: 'Source: CDC, 2023',
  },
  {
    value: 1,
    suffix: '',
    prefix: '#',
    label: 'Leading cause of injury death in adults 65+',
    sublabel: 'Source: CDC, 2023',
  },
  {
    value: 50,
    suffix: 'B+',
    prefix: '$',
    label: 'Annual medical cost of falls in the US',
    sublabel: 'Source: CDC, 2022',
  },
];

function FallStat({ value, suffix, prefix = '', decimals = 0, label, sublabel }: StatConfig) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((eased * value).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(value);
    };
    requestAnimationFrame(step);
  }, [inView, value, decimals]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="card text-center p-8 flex flex-col"
    >
      <p className="font-display text-5xl font-bold text-gray-900 mb-3">
        {prefix}{count.toFixed(decimals)}{suffix}
      </p>
      <p className="text-gray-700 text-lg leading-snug flex-1">{label}</p>
      {sublabel && <p className="text-xs text-gray-500/80 mt-3 italic">{sublabel}</p>}
    </motion.div>
  );
}

export default function TheScience() {
  return (
    <section id="science">

      {/* Why it matters. WHY warm and not dark red (2026-12-04): the app never
          alarms people, and the old copy claimed more than the site can show. */}
      <div className="bg-honey-soft py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-14"
          >
            <span className="eyebrow !bg-white">
              Why It Matters
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-6 leading-tight">
              Falls are the{' '}
              <span className="text-brand">leading cause of injury death</span>{' '}
              in older adults.
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
              Many falls happen in ordinary moments, when your attention is somewhere else.
              Balance is something you can practice.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {FALL_STATS.map((stat) => (
              <FallStat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>

      {/* Evidence teaser — bridge to /science */}
      <div className="bg-canvas py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-center mb-12"
          >
            <span className="eyebrow">
              The Solution
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-6 leading-tight">
              More than a walk.{' '}
              <span className="text-brand">Built on fall-prevention research.</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Dual-task walking training means doing something with your mind while you walk. Here
              are a few of the findings, and the research page also shows where the evidence is
              weaker.
            </p>
          </motion.div>

          {/* Two headline stats */}
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {[
              { value: '44', label: 'Studies in the 2025 meta-analysis', sub: 'European Geriatric Medicine, 2025' },
              { value: '76.6%', label: 'Of a separate 30-trial review reported better balance', sub: 'IJERPH, 2022' },
            ].map((stat, i) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="text-center p-8 bg-brand-muted rounded-3xl border border-brand-light"
              >
                <p className="text-5xl font-bold text-brand mb-2">{stat.value}</p>
                <p className="text-gray-700 text-lg leading-snug">{stat.label}</p>
                <p className="text-xs text-gray-500 mt-2 italic">{stat.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Single citation teaser */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="bg-gray-50 rounded-3xl p-7 border-l-4 border-brand mb-10"
          >
            <p className="text-gray-700 text-lg leading-relaxed mb-3">
              In a trial of older adults at high risk of falling, those who added cognitive
              challenges to treadmill walking had a 42% lower fall rate than those who did the
              same walking without them.
            </p>
            <p className="text-sm text-gray-500 italic">Mirelman et al., The Lancet, 2016, the V-TIME trial</p>
          </motion.div>

          {/* CTA to /science */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-center"
          >
            <Link
              href="/science"
              className="btn btn-sage !gap-2 text-base"
            >
              Read the full research
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
