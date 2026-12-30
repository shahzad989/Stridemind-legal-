import type { ReactNode } from 'react';
import { Cast } from './Cast';

// The two explaining diagrams: the Timed Up and Go test (/fall-risk-screening)
// and dual-task cost (/science).
//
// WHY these are page elements and no longer pictures (owner, 2026-12-30: "ensure
// any other images are good"): each was one wide SVG file with its words drawn in,
// so on a phone the words shrank to about five pixels and could not be read. Here
// the words are real text, the steps wrap, and nothing gets smaller than the page.
// WHY Walt: the old seated figure was a dot on a T, and the people on this site are
// Walt and June, never a stranger (components/art/Cast.tsx). No headphones: this is
// a clinic test, and Stridemind is kept out of it (see the page's own comment).
// The old files stay in public/images for anyone who linked to them.

const CARD = 'rounded-3xl border border-line bg-white px-5 py-8 sm:px-8';

function Chair({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 11} y={50} width={5} height={56} rx={2} fill="#A67F58" />
      <rect x={x + 13} y={86} width={5} height={20} rx={2} fill="#A67F58" />
      <rect x={x - 11} y={83} width={30} height={6} rx={3} fill="#C9A27A" />
    </g>
  );
}

const STEPS: { label: string; art: ReactNode }[] = [
  { label: '1. Start seated', art: <><Chair x={52} /><Cast kind="walt" pose="sit" x={54} y={106} s={0.092} /></> },
  { label: '2. Stand up', art: <><Chair x={42} /><Cast kind="walt" pose="stand" x={74} y={106} s={0.092} /></> },
  { label: '3. Walk ~10 feet', art: <Cast kind="walt" x={60} y={105} s={0.092} /> },
  {
    label: '4. Turn around',
    art: (
      <>
        <path d="M33 97 A27 9 0 0 0 87 95" fill="none" stroke="#C98F1F" strokeWidth={3.5} strokeLinecap="round" />
        <path d="M80 95.5 L87.5 89 L93.5 97" fill="none" stroke="#C98F1F" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
        <Cast kind="walt" pose="stand" x={60} y={101} s={0.088} />
      </>
    ),
  },
  { label: '5. Walk back', art: <Cast kind="walt" flip x={60} y={105} s={0.092} /> },
  { label: '6. Sit back down', art: <><Chair x={52} /><Cast kind="walt" pose="sit" x={54} y={106} s={0.092} /></> },
];

export function TimedUpAndGoDiagram() {
  return (
    <div className={CARD}>
      <p className="text-balance text-center font-display text-2xl text-gray-900">The Timed Up and Go test</p>
      <p className="mt-1 text-balance text-center text-base text-gray-600">Six steps, one stopwatch</p>
      <ol className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
        {STEPS.map((step) => (
          <li key={step.label} className="text-center">
            <svg viewBox="0 0 120 120" aria-hidden="true" className="mx-auto w-full max-w-[150px]">
              <defs>
                <clipPath id="tug-disc"><circle cx={60} cy={60} r={58} /></clipPath>
              </defs>
              <g clipPath="url(#tug-disc)">
                <rect width={120} height={120} fill="#E6EFDF" />
                <rect y={106} width={120} height={14} fill="#BFD9AE" />
              </g>
              {step.art}
            </svg>
            <span className="mt-2 block text-base font-semibold text-gray-900">{step.label}</span>
          </li>
        ))}
      </ol>
      <div className="mt-8 rounded-2xl bg-honey-soft text-balance px-5 py-4 text-center text-honey-deep">
        <p className="font-display text-lg">12 seconds or longer</p>
        <p className="mt-1 text-pretty text-base">CDC guidance flags this as an increased risk of falling for community-dwelling adults aged 65 and over.</p>
      </div>
      <p className="mt-4 text-balance text-center text-sm text-gray-600">The test predicts risk. It does not diagnose.</p>
    </div>
  );
}

/** Footfalls along a line, placed by percent so the dots stay round at any width. */
function Track({ at, dot }: { at: number[]; dot: string }) {
  return (
    <div aria-hidden="true" className="relative my-4 h-5">
      <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-line" />
      {at.map((x) => (
        <span key={x} style={{ left: `${x}%` }} className={`absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-5 sm:w-5 ${dot}`} />
      ))}
    </div>
  );
}

export function DualTaskCostDiagram() {
  return (
    <div className={CARD}>
      <p className="text-balance text-center font-display text-2xl text-gray-900">What dual-task cost looks like</p>
      <p className="mt-1 text-balance text-center text-base text-gray-600">The gap between walking with your full attention, and walking while your mind is busy</p>
      <p className="mt-8 font-display text-lg text-brand">Walking, undivided attention</p>
      <Track at={[6, 20, 34, 48, 62, 76, 90]} dot="bg-brand" />
      <p className="text-sm text-gray-600">Even, regular steps</p>
      <p className="mt-8 font-display text-lg text-honey-deep">Walking, plus a mental task</p>
      <Track at={[6, 20, 32, 53, 65, 77, 90]} dot="bg-terracotta" />
      {/* The pointer sits under the middle of the wide gap, 42.5% along. */}
      <div className="relative pt-3">
        <span aria-hidden="true" className="absolute left-[42.5%] top-0 h-6 w-6 -translate-x-1/2 rotate-45 rounded-sm bg-honey-soft" />
        <div className="relative rounded-2xl bg-honey-soft px-5 py-4 text-honey-deep">
          <p className="font-display text-lg">This gap is dual-task cost</p>
          <p className="mt-1 text-pretty text-base">The moment stride slows or hesitates because attention has to split between walking and thinking.</p>
        </div>
      </div>
      <p className="mt-4 text-balance text-center text-sm text-gray-600">Conceptual illustration, not data from a specific trial.</p>
    </div>
  );
}
