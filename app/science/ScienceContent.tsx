'use client';

import { motion, useInView, type Variants } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { ResearchScene } from '@/components/art/Scenes';
import {
  BARBAN_2017,
  CAZZOLLI_2026,
  CDC_FALLS,
  COCHRANE_2019,
  EGM_2025,
  ERCAN_YILDIZ_2024,
  GAVELIN_2021,
  IJERPH_2022,
  VAN_HET_REVE_2014,
  VTIME_2016,
  WOLLESEN_2017,
  type Citation,
} from '@/lib/citations';
import { SCIENCE_QA } from './qa';
import StoreButtons from '@/components/StoreButtons';

// --- Animated counter ---

interface StatConfig {
  value: number;
  suffix: string;
  prefix?: string;
  decimals?: number;
  label: string;
  sub: string;
}

const HEADLINE_STATS: StatConfig[] = [
  { value: 44, suffix: '', label: 'Randomized controlled trials', sub: 'European Geriatric Medicine, 2025' },
  { value: 2782, suffix: '', label: 'Participants across those trials', sub: 'Meta-analysis, 2025' },
  { value: 76.6, suffix: '%', decimals: 1, label: 'Of a separate 30-trial review reported better balance', sub: 'IJERPH, 2022' },
];

function AnimatedStat({ value, suffix, prefix = '', decimals = 0, label, sub }: StatConfig) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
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
      className="text-center p-8 bg-white rounded-3xl border border-brand-light shadow-sm"
    >
      <p className="text-5xl font-bold text-brand mb-2">
        {prefix}{count.toFixed(decimals)}{suffix}
      </p>
      <p className="text-gray-700 font-medium leading-snug">{label}</p>
      <p className="text-xs text-gray-500 mt-2 italic">{sub}</p>
    </motion.div>
  );
}

// --- Stagger variants ---

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

// --- Mechanism cards ---
//
// The third card used to read "Direct head-to-head trials show that adding a
// cognitive layer to an otherwise identical exercise program produces
// significantly larger reductions in falls." That plural was not supportable.
// One trial on this site shows that (V-TIME, 2016). The other head-to-head
// trial we cite (van het Reve 2014) looked for exactly that effect and did not
// find it, so citing "trials" as a body of agreeing evidence misrepresented our
// own sources. The card now says what each trial actually found, which is a
// more interesting and more defensible claim than the one it replaced.
const MECHANISM = [
  {
    label: 'What it is',
    body: 'Dual-task training means performing a cognitive exercise, such as number recall, pattern recognition, or memory sequences, at the same time as walking. It trains the specific brain and body coordination that everyday movement depends on, and that tends to weaken with age.',
  },
  {
    label: 'Why it works',
    body: 'Repeated practice at doing both at once builds the capacity to divide attention, to keep walking automatic, and to keep thinking clearly under load. Over several weeks the brain gets better at allocating attention between the two, which is what reduces the gait disruption that leads to falls in real environments.',
  },
  {
    label: 'What the head-to-head trials show, and where they disagree',
    body: 'When researchers hold the physical exercise constant and add only a cognitive layer, the added layer reliably improves dual-task walking, divided attention, and gait initiation. Whether it also reduces falls beyond what the exercise alone achieves is less settled. One trial found a 42% lower fall rate from the cognitive layer alone. Another looked for the same effect and found that falls fell sharply in both groups, with no measurable difference between them.',
  },
];

// --- How Stridemind applies it ---
//
// WHY REWRITTEN (2026-12-14): the old four cards ("Structured strides",
// "Progressive difficulty", "Designed for 55+") described the app before
// Striddle, the training path, own audio, home sessions and the check-in
// existed, and one carried an age number, which user-facing copy no longer
// does. Each card now names a real part of the app and, where it fits, the
// research idea above it serves. Wording mirrors the homepage's WaysToTrain
// and MonthlyCheckin sections so the two pages describe one app. Claims stay
// on the method ("the kind of comparison researchers use"), never on an
// outcome the app itself has been shown to produce.
const APP_FEATURES = [
  { label: 'Striddle, every day', detail: 'One new mystery a day, the same for everyone. You ask questions out loud while you walk, or from your chair, and work out the answer from five clues. It is meant to take real thought, because the task has to compete for your attention to count as dual-task training.' },
  { label: 'Your training path', detail: 'Each kind of question is its own skill with ten levels. A level only goes up, and harder questions arrive as you get the easier ones right, so the challenge keeps pace with you.' },
  { label: 'Game walks and guided walks', detail: 'Walks built around a game with Walt, and guided walks that each work on memory, focus or quick thinking while you keep moving.' },
  { label: 'Your own podcast or music', detail: 'Keep listening to what you already enjoy. Every few minutes a short thinking task joins in, so an ordinary walk becomes a training walk.' },
  { label: 'At home', detail: 'Sessions to do sitting down, and balance sessions done standing with a table or desk to hold, for days when you stay in.' },
  { label: 'A monthly check-in', detail: 'Once a month, a short check-in compares how well you think while walking with how you do sitting still. That gap is the dual-task cost described above.' },
];

// --- Citation groups ---

// WHY GROUPED AND FOLDED (2026-10-17): the page grew to ten equal-weight cards,
// which read as a wall. Two groups mirror the argument the page makes (falls
// and balance first, thinking skills second), and only the strongest cards in
// each stay open. The folded cards are still in the HTML, only hidden, so
// nothing is removed for search engines or for anyone who opens the fold.
// `visible` order is deliberate: broadest, most relevant-to-healthy-walkers
// evidence first. Add new citations to a group here AND to ALL_CITATIONS in
// lib/citations.ts, which still drives the structured data.
const CITATION_GROUPS: { heading: string; intro: string; visible: Citation[]; folded: Citation[] }[] = [
  {
    heading: 'Falls and balance',
    intro: 'Whether training like this keeps people steadier on their feet.',
    visible: [COCHRANE_2019, EGM_2025, ERCAN_YILDIZ_2024],
    folded: [VTIME_2016, IJERPH_2022],
  },
  {
    heading: 'Thinking skills and confidence',
    intro: 'What adding a thinking task does for the mind, and for worry about falling.',
    visible: [CAZZOLLI_2026, GAVELIN_2021],
    folded: [VAN_HET_REVE_2014, BARBAN_2017, WOLLESEN_2017],
  },
];

function CitationCard({ c }: { c: Citation }) {
  return (
    <div className="bg-white rounded-3xl p-7 border-l-4 border-brand shadow-sm">
      <p className="text-gray-800 text-lg leading-relaxed mb-4 font-medium">{c.finding}</p>
      <p className="text-gray-600 text-base leading-relaxed mb-4">{c.basis}</p>
      <p className="text-sm text-gray-500 italic">
        {c.authors} {c.journal}, {c.year}.{' '}
        <a
          href={c.url}
          className="text-brand underline underline-offset-2 hover:text-brand-dark not-italic"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the source
        </a>
      </p>
    </div>
  );
}

function CitationGroup({ group }: { group: (typeof CITATION_GROUPS)[number] }) {
  const [open, setOpen] = useState(false);
  const foldedId = `folded-${group.heading.toLowerCase().replace(/[^a-z]+/g, '-')}`;
  return (
    <div>
      <h3 className="font-display text-2xl text-gray-900">{group.heading}</h3>
      <p className="text-gray-600 mt-1 mb-5">{group.intro}</p>
      <div className="space-y-5">
        {group.visible.map((c) => (
          <CitationCard key={c.id} c={c} />
        ))}
      </div>
      <div id={foldedId} hidden={!open} className="space-y-5 mt-5">
        {group.folded.map((c) => (
          <CitationCard key={c.id} c={c} />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={foldedId}
        className="mt-5 text-sm font-semibold text-brand-dark hover:text-brand underline underline-offset-2"
      >
        {open ? 'Show fewer studies' : `Show ${group.folded.length} more studies`}
      </button>
    </div>
  );
}

// --- Main component ---

export default function ScienceContent() {
  return (
    <div className="pt-24">

      {/* Hero
          The old H1 was "The science behind Stridemind", which only answers a
          question someone asks once they already know the product exists. The
          page's real job is to answer the question people actually ask about
          the method, so the H1 is now that question and the product comes
          second. */}
      <PageHero badge="Peer-Reviewed Evidence" title="Does dual-task training actually prevent falls?" art={<ResearchScene />}>
        <p>
          Walking while giving your mind something to do is one of the more replicated
          ideas in fall prevention research. This page sets out what the trials found
          and how strong each finding is. Stridemind is
          built on this method, and every figure below is quoted with the studies it
          came from.
        </p>
      </PageHero>

      {/* Animated stats */}
      <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
        <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-6">
          {HEADLINE_STATS.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      {/* The Problem */}
      <section className="bg-gray-900 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-block bg-red-900/50 text-red-300 text-xs font-semibold px-3 py-1 rounded-full mb-5 border border-red-800/50">
              The Problem
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-6 leading-tight">
              Falls are the leading cause of injury death in adults 65 and older.
            </h2>
            {/* The cost figure was "$50 billion" here for a year. That is the
                2015 number. CDC now puts the annual health care cost of
                non-fatal older adult falls at $80 billion. */}
            <p className="text-xl text-gray-400 leading-relaxed mb-8">
              About 1 in 4 older adults reports falling each year, which is more than 14 million
              people. The annual health care cost of non-fatal falls in the United States is
              around $80 billion. Falls are not simply accidents. They are the predictable
              result of coordination between brain and body that has not been trained.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-7"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              The root cause is{' '}
              <strong className="text-white">cognitive-motor interference</strong>, which is what
              happens when your brain struggles to manage movement and thinking at the same time
              and your walking becomes less stable. This is the well-documented effect of people
              stopping walking when they start talking, and it is a measurable predictor of who
              will fall.
            </p>
            <p className="text-sm text-gray-500 italic mt-4">{CDC_FALLS.reference}</p>
          </motion.div>
        </div>
      </section>

      {/* Mechanism */}
      <section className="bg-canvas py-20 px-6 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <span className="eyebrow">
              The Mechanism
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-gray-900 leading-tight">
              What dual-task training actually does
            </h2>
          </motion.div>

          <figure className="mb-10">
            <img
              src="/images/dual-task-cost-diagram.svg"
              alt="Diagram comparing two walking tracks: evenly spaced steps when walking with full attention, versus steps that hesitate and bunch together at one point when a mental task is added, illustrating dual-task cost."
              width={1200}
              height={675}
              loading="lazy"
              className="w-full h-auto rounded-3xl border border-gray-100"
            />
            <figcaption className="text-sm text-gray-500 mt-3 text-center">
              Dual-task cost is the drop in walking performance, most often a slowed or hesitant
              stride, that shows up when attention has to split between walking and a mental task.
            </figcaption>
          </figure>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-5"
          >
            {MECHANISM.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="bg-brand-muted rounded-3xl p-7 border border-brand-light"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.label}</h3>
                <p className="text-gray-600 leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Citations
          Each card now carries the finding and the exact basis for it in the
          same block. Separating a claim from the study size, the confidence
          interval, and the caveats is how this page previously ended up
          quoting a pooled result beside the wrong denominator, and it is also
          what makes a passage unusable to anything trying to verify it. */}
      <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <span className="eyebrow">
              Research Citations
            </span>
            <h2 className="font-display text-4xl text-gray-900 leading-tight">
              What the peer-reviewed literature says
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mt-4">
              Each finding below is followed by exactly what it rests on, including how many
              studies and how many people, so you can weigh it yourself.
            </p>
          </motion.div>

          <div className="space-y-14">
            {CITATION_GROUPS.map((g) => (
              <CitationGroup key={g.heading} group={g} />
            ))}
          </div>
        </div>
      </section>

      {/* V-TIME */}
      <section className="bg-gray-900 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <span className="inline-block bg-white/10 text-white text-xs font-semibold px-3 py-1 rounded-full mb-5 border border-white/20">
              Head-to-Head Evidence
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              The same walk, with a very different outcome.
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed">
              In a trial published in <em>The Lancet</em>, researchers split 302 older adults at
              high risk of falling into two groups. Both walked on a treadmill for 45 minutes,
              three times a week, for six weeks. One group simply walked. The other walked while
              handling cognitive challenges, including obstacles, path choices, and distractions.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-5 mb-10">
            {[
              {
                label: 'Treadmill only',
                stat: 'No significant reduction',
                detail: 'Falls went from 10.7 to 8.3 per six months, a change that was not statistically significant.',
                muted: true,
              },
              {
                label: 'Treadmill with cognitive challenges',
                stat: '42% fewer falls',
                detail: 'Falls went from 11.9 to 6.0 per six months. Incident rate ratio 0.58, 95% CI 0.36 to 0.96.',
                muted: false,
              },
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
                className={`rounded-3xl p-7 border ${item.muted ? 'bg-white/5 border-white/10' : 'bg-brand/20 border-brand/40'}`}
              >
                <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${item.muted ? 'text-gray-500' : 'text-green-400'}`}>
                  {item.label}
                </p>
                <p className={`text-3xl font-bold mb-2 ${item.muted ? 'text-gray-400' : 'text-white'}`}>
                  {item.stat}
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-white/5 border border-white/10 rounded-3xl p-7"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              Both groups did the same physical exercise for the same length of time. The only
              difference was the cognitive layer, and that layer went with a{' '}
              <strong className="text-white">42% lower fall rate</strong> over the following six
              months. This is the single clearest result behind the whole approach, and it is
              worth saying that it is one trial. The section below sets out where other trials
              have disagreed.
            </p>
            <p className="text-sm text-gray-400 italic mt-4">
              {VTIME_2016.authors} {VTIME_2016.journal}, {VTIME_2016.year}. V-TIME trial, 302
              participants across five centres.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Questions and answers.
          Rendered always-open rather than as an accordion. Collapsed answers
          are the single most common way a page's best content becomes
          invisible to crawlers and screen readers, and there is no reason to
          hide a reference section behind a click. */}
      <section id="questions" className="bg-brand-muted py-20 px-6 border-b border-brand-light">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <span className="eyebrow">
              Common Questions
            </span>
            <h2 className="font-display text-4xl text-gray-900 leading-tight">
              Questions people ask about dual-task training
            </h2>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {SCIENCE_QA.map((item) => (
              <motion.div
                key={item.q}
                variants={fadeUp}
                className="bg-white rounded-3xl p-7 border border-brand-light shadow-sm"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{item.q}</h3>
                <p className="text-gray-600 leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How Stridemind applies it */}
      <section className="bg-canvas py-20 px-6 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-8"
          >
            <span className="eyebrow">
              How Stridemind Applies This
            </span>
            <h2 className="font-display text-4xl text-gray-900 mb-5 leading-tight">
              A practical version of the training used in the trials
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Stridemind turns dual-task training into an audio app for iPhone and Android that
              needs no equipment. A calm voice gives your mind something to work on while you
              walk, so your phone stays in your pocket and your eyes stay on the path. On days
              you stay in, you can do it from your chair.
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-5"
          >
            {APP_FEATURES.map((item) => (
              <motion.div
                key={item.label}
                variants={fadeUp}
                className="bg-brand-muted rounded-xl p-5 border border-brand-light"
              >
                <p className="font-bold text-gray-900 mb-1">{item.label}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mx-auto text-center"
        >
          <h2 className="font-display text-3xl text-gray-900 mb-4">Ready to try it?</h2>
          <p className="text-gray-600 mb-7">
            Stridemind is free on the App Store and Google Play, and Striddle is free every
            day. It works on any walk, or from your chair.
          </p>
          <StoreButtons buttonClassName="inline-flex items-center gap-2 bg-gray-900 text-white px-7 py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors" />
        </motion.div>
      </section>

    </div>
  );
}
