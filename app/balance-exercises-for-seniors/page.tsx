import type { Metadata } from 'next';
import Link from 'next/link';
import { COCHRANE_2019, ERCAN_YILDIZ_2024, IJERPH_2022 } from '@/lib/citations';
import {
  ChairRiseDrawing,
  GrapevineDrawing,
  HeelToToeDrawing,
  OneLegStandDrawing,
  SidewaysWalkDrawing,
  StepUpDrawing,
} from '@/components/BalanceDrawings';

// WHY THIS PAGE EXISTS (2026-12-03)
// Keyword data (DataForSEO, Google Ads, US) put "balance exercises for seniors"
// at about 14,800 searches a month, with "top 10 balance exercises for seniors
// at home" at 1,600 and climbing, and Search Console showed the site appearing
// for none of it: Google files Stridemind under brain training only. This page
// answers the plain question people type (which exercises, how, how often)
// and then makes one honest addition: practising balance with a thinking task
// once the moves feel easy, which is the part ordinary exercise sheets leave out.
//
// It does not compete with /blog/why-balance-training-alone-isnt-enough. That
// post argues the case for dual-task training; this page is the practical
// routine, and it links to the post for the argument.
//
// WHERE THE EXERCISES COME FROM
// Every move, repetition count and safety note is taken from two public health
// sources read in full on 2026-12-03, written here in our own words, never
// invented: the NHS "Balance exercises" page (last reviewed 7 November 2023)
// and the CDC STEADI "Chair Rise Exercise" brochure (2017). Do not add a move,
// change a count or loosen a safety note without a source of the same standing.
// The NIA balance page could not be loaded that day, so nothing here relies on it.
//
// RESEARCH FIGURES come only from lib/citations.ts. Ercan Yildiz 2024's edge
// over other exercise is "slightly", never "better" (see its comment there).
//
// Server component with no animation, like /brain-training-alternatives, so
// every word is in the server HTML for screen readers and answer engines.

const NHS_URL = 'https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/balance-exercises/';
const CDC_CHAIR_RISE_URL = 'https://www.cdc.gov/steadi/pdf/steadi-brochure-chairriseex-508.pdf';
const CDC_WHAT_YOU_CAN_DO_URL = 'https://www.cdc.gov/steadi/pdf/steadi-brochure-whatyoucando-508.pdf';

const PAGE_URL = 'https://stridemind.app/balance-exercises-for-seniors';
const TITLE = 'Balance Exercises for Seniors: Six Simple Moves to Do at Home';
const SUMMARY =
  'Six balance exercises older adults can do at home, taken from NHS and CDC guidance, with how often to do them, how to stay safe, and how adding a thinking task makes the practice closer to real life.';

export const metadata: Metadata = {
  title: `${TITLE} | Stridemind`,
  description:
    'Six simple balance exercises for seniors to do at home, from NHS and CDC guidance. Step by step, how often to do them, and how to make them harder safely.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: SUMMARY,
    url: PAGE_URL,
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

type Exercise = {
  name: string;
  source: 'NHS' | 'CDC';
  why: string;
  steps: string[];
  amount: string;
  tip: string;
  Drawing: () => React.JSX.Element;
};

// Order: the chair rise first because it is done from a seat and builds the leg
// strength the standing moves rely on; then the moves get gradually harder.
const EXERCISES: Exercise[] = [
  {
    name: 'Chair rise',
    Drawing: ChairRiseDrawing,
    source: 'CDC',
    why: 'Strengthens the muscles in your thighs and buttocks, which do most of the work of keeping you upright.',
    steps: [
      'Sit near the front of a sturdy chair, knees bent and feet flat on the floor about shoulder-width apart.',
      'Rest your hands lightly on the seat beside you. Keep your back and neck straight and your chest slightly forward.',
      'Breathe in and lean forward until you feel your weight move onto the front of your feet.',
      'Breathe out and stand up slowly, using your hands as little as you can.',
      'Pause for one full breath in and out.',
      'Breathe in as you lower yourself slowly back to the seat. Control the movement all the way down rather than dropping into the chair.',
    ],
    amount: 'Ten to fifteen times, rest for a minute, then a second set of ten to fifteen. Start with fewer if that is too many and build up.',
    tip: 'The goal over time is to stand without using your hands at all.',
  },
  {
    name: 'Sideways walking',
    Drawing: SidewaysWalkDrawing,
    source: 'NHS',
    why: 'Practises moving your weight from side to side, which is how many slips and trips begin.',
    steps: [
      'Stand with your feet together and your knees slightly bent.',
      'Step one foot out to the side, slowly and with control.',
      'Bring the other foot across to meet it.',
      'Keep your hips level as you step, rather than letting them drop.',
    ],
    amount: 'Ten steps one way and ten back, or from one side of a room to the other.',
    tip: 'Walk alongside a kitchen counter so a hand is always close by.',
  },
  {
    name: 'Simple grapevine',
    Drawing: GrapevineDrawing,
    source: 'NHS',
    why: 'Walking sideways by crossing one foot over the other asks more of your balance than an ordinary side step.',
    steps: [
      'Cross your right foot over in front of your left.',
      'Bring your left foot across to join it.',
      'Repeat, then lead with the other foot to come back.',
    ],
    amount: 'Five cross-steps to each side.',
    tip: 'Smaller steps work your balance harder. Rest your fingertips on a wall if you need to.',
  },
  {
    name: 'Heel-to-toe walk',
    Drawing: HeelToToeDrawing,
    source: 'NHS',
    why: 'Walking on a narrow line trains the small corrections your ankles and hips make with every step.',
    steps: [
      'Stand tall and place your right heel on the floor directly in front of your left toes.',
      'Then place your left heel directly in front of your right toes.',
      'Keep your eyes looking ahead the whole time, not down at your feet.',
    ],
    amount: 'At least five steps.',
    tip: 'Start with your fingertips on a wall, and move away from it as you get steadier.',
  },
  {
    name: 'One-leg stand',
    Drawing: OneLegStandDrawing,
    source: 'NHS',
    why: 'Standing on one leg is the position you are briefly in every time you take a step.',
    steps: [
      'Stand facing a wall with your arms out in front and your fingertips touching it.',
      'Lift one foot off the floor, keeping your hips level and a slight bend in the standing knee.',
      'Hold, then place the foot back down gently.',
    ],
    amount: 'Hold for five to ten seconds, three times on each leg.',
    tip: 'Keep your fingertips on the wall for as long as you need them. Lightly touching is still practice.',
  },
  {
    name: 'Step-up',
    Drawing: StepUpDrawing,
    source: 'NHS',
    why: 'Stepping up and down builds the strength and control you use on stairs and kerbs.',
    steps: [
      'Use a bottom stair, ideally with a handrail, or a step near a wall you can touch.',
      'Step up with your right foot, then bring your left foot up to join it.',
      'Step back down and return to where you started.',
    ],
    amount: 'Up to five steps leading with each leg, slowly and with control.',
    tip: 'Hold the handrail. This one is about control, not speed.',
  },
];

const THINKING_TASKS = [
  'Count backwards from 100 in threes during the heel-to-toe walk.',
  'Name an animal for each letter of the alphabet while you hold a one-leg stand.',
  'Spell a five-letter word backwards on each step of the grapevine.',
  'Name as many vegetables as you can during a set of sideways walking.',
];

const QA = [
  {
    q: 'What are the best balance exercises for seniors?',
    a: 'Good choices are the ones that train the positions you are in when you lose your balance: standing on one leg, walking on a narrow line, stepping sideways, and getting up from a chair. The NHS recommends sideways walking, the grapevine, the heel-to-toe walk, the one-leg stand and the step-up, and the CDC recommends the chair rise for leg strength. All six are on this page with step-by-step instructions.',
  },
  {
    q: 'How often should seniors do balance exercises?',
    a: 'The NHS suggests doing its balance exercises at least twice a week, and building up the number of repetitions slowly over time. Doing a little more often is fine as long as it feels comfortable.',
  },
  {
    q: 'What are five exercises for balance?',
    a: 'Sideways walking, the simple grapevine, the heel-to-toe walk, the one-leg stand and the step-up. These are the five in the NHS balance routine, and each one can be done at home next to a wall, counter or sturdy chair.',
  },
  {
    q: 'Can older adults really improve their balance?',
    a: `Yes. ${COCHRANE_2019.finding} That comes from a Cochrane review of trials in older adults living at home, which is one of the most trusted forms of medical evidence.`,
  },
  {
    q: 'Why add a thinking task to balance exercises?',
    a: 'Because most stumbles happen while your mind is on something else, such as a conversation, a shopping list, or the traffic. Practising balance while your attention is split trains that exact situation. Reviews of this kind of training, called dual-task training, found it improved balance in older adults. Only add a thinking task once an exercise already feels steady.',
  },
  {
    q: 'Should I talk to a doctor before doing balance exercises?',
    a: 'If you have fallen, feel unsteady, or are worried about falling, the CDC advises telling your healthcare provider and asking them which kind of exercise programme suits you. The same applies if you have a heart, joint or balance condition. The exercises here are gentle, but a doctor or physical therapist can tell you where to start.',
  },
];

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: TITLE,
  description: SUMMARY,
  isPartOf: { '@id': 'https://stridemind.app/#website' },
  about: { '@id': 'https://stridemind.app/#app' },
};

// Same Article pattern as /brain-training-alternatives. dateModified is this
// page's own date because its sources (NHS, CDC) were read for this page, not in
// the 2026-08-22 evidence pass that EVIDENCE_LAST_VERIFIED records.
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${PAGE_URL}#article`,
  headline: TITLE,
  description: SUMMARY,
  mainEntityOfPage: PAGE_URL,
  datePublished: '2026-12-03',
  dateModified: '2026-12-03',
  author: {
    '@type': 'Person',
    '@id': 'https://stridemind.app/about#founder',
    name: 'Ibrahim Shahzad',
  },
  publisher: { '@id': 'https://stridemind.app/#organization' },
  citation: [
    'NHS. Balance exercises. Page last reviewed 7 November 2023.',
    'Centers for Disease Control and Prevention, STEADI. Chair Rise Exercise. 2017.',
    'Centers for Disease Control and Prevention, STEADI. What You Can Do to Prevent Falls. 2017.',
    COCHRANE_2019.reference,
    ERCAN_YILDIZ_2024.reference,
    IJERPH_2022.reference,
  ],
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
    { '@type': 'ListItem', position: 2, name: 'Balance Exercises for Seniors' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: QA.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export default function BalanceExercisesPage() {
  return (
    <>
      {[webPageJsonLd, articleJsonLd, breadcrumbJsonLd, faqJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="pt-24">
        {/* Hero. The opening paragraph stands alone as a complete answer. */}
        <section className="bg-white py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
              A Routine You Can Start Today
            </span>
            <h1 className="font-display text-5xl sm:text-6xl text-gray-900 mb-6 leading-tight">
              Balance exercises for seniors you can do at home
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Six simple moves make a complete balance routine: the chair rise, sideways walking,
              the grapevine, the heel-to-toe walk, the one-leg stand and the step-up. They come from
              NHS and CDC guidance, they need nothing more than a wall, a counter or a sturdy chair,
              and doing them at least twice a week is a good place to start. Once they feel easy,
              adding a simple thinking task makes the practice much closer to the moments when
              people actually lose their balance.
            </p>
          </div>
        </section>

        {/* Safety first */}
        <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              Before you start
            </h2>
            <ul className="space-y-4">
              {[
                'Do every exercise next to a wall, a kitchen counter or a sturdy chair, so there is always something to hold if you wobble.',
                'Wear comfortable clothes and supportive shoes, and keep some water nearby.',
                'Start with fewer repetitions than listed and build up slowly over the weeks.',
                'If you have fallen recently, feel unsteady, or worry about falling, tell your doctor and ask which exercise programme is right for you before you begin.',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-lg text-gray-700 leading-relaxed">
                  <span className="text-brand font-bold flex-shrink-0 pt-0.5" aria-hidden="true">
                    &middot;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* The six exercises */}
        <section className="bg-white py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              The six exercises
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
              They are listed from the gentlest to the most demanding. Do them in this order, and
              leave out any that feel unsafe for now. Leaving one out is the right call, not a failure.
            </p>
            <ol className="space-y-8">
              {EXERCISES.map((ex, i) => (
                <li key={ex.name} className="bg-white rounded-2xl p-7 border border-brand-light shadow-sm">
                  {/* Drawing beside the heading on wider screens, above it on phones. */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-4">
                    <ex.Drawing />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 leading-snug">
                        {i + 1}. {ex.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{ex.why}</p>
                    </div>
                  </div>
                  <ol className="list-decimal pl-6 space-y-2 text-lg text-gray-700 leading-relaxed mb-4">
                    {ex.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                  <p className="text-gray-800 leading-relaxed mb-2">
                    <span className="font-semibold">How much: </span>
                    {ex.amount}
                  </p>
                  <p className="text-gray-800 leading-relaxed mb-3">
                    <span className="font-semibold">Tip: </span>
                    {ex.tip}
                  </p>
                  <p className="text-sm text-gray-500">
                    Source:{' '}
                    {ex.source === 'NHS' ? (
                      <a href={NHS_URL} target="_blank" rel="noopener noreferrer" className="underline">
                        NHS balance exercises
                      </a>
                    ) : (
                      <a href={CDC_CHAIR_RISE_URL} target="_blank" rel="noopener noreferrer" className="underline">
                        CDC STEADI Chair Rise Exercise
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* How often */}
        <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              How often to do them
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              The NHS suggests doing balance exercises at least twice a week, alongside some
              strength and flexibility work, and increasing the repetitions gradually. The whole
              routine above takes around fifteen minutes once you know it.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              It is worth the effort. {COCHRANE_2019.finding} That finding comes from a Cochrane
              review of trials in older adults living in their own homes.
            </p>
          </div>
        </section>

        {/* The twist: add a thinking task */}
        <section className="bg-white py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              When they feel easy, add something to think about
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Most people do not lose their balance while concentrating on their balance. It
              happens while they are talking, carrying something, or thinking about what comes
              next. Practising balance with a quiet room and a clear head trains the body, but it
              never rehearses that moment of divided attention.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Researchers call training both at once dual-task training, and it has been studied
              in older adults for years. {IJERPH_2022.finding} A 2024 meta-analysis that looked only
              at healthy older adults who could walk on their own found that it improved balance
              more than no training, and slightly more than other kinds of exercise.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              You can try it with the routine above. Once an exercise feels steady with your
              fingertips on the wall, add one of these:
            </p>
            <ul className="space-y-3 mb-6">
              {THINKING_TASKS.map((task) => (
                <li key={task} className="flex gap-3 text-lg text-gray-700 leading-relaxed">
                  <span className="text-brand font-bold flex-shrink-0 pt-0.5" aria-hidden="true">
                    &middot;
                  </span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>
            <p className="text-lg text-gray-700 leading-relaxed">
              If you wobble, stop the thinking task and steady yourself first. The balance always
              comes first. For the longer explanation of why this works, read{' '}
              <Link href="/blog/why-balance-training-alone-isnt-enough" className="text-brand underline">
                why balance training alone is not enough
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Where Stridemind fits */}
        <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              Where Stridemind fits
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Stridemind is an audio app that does the thinking part for you. A calm voice gives
              you something to work through, such as numbers, words or a short list to remember,
              while you walk or while you practise balance at your kitchen counter. Nothing needs
              to be watched or tapped, so your eyes stay on where you are.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              It is a wellness app, not a medical device, and no trial has tested Stridemind
              itself. The research above was done on dual-task training in general. If you have a
              diagnosed balance condition or have fallen recently, your doctor or a physical
              therapist is the right first step.
            </p>
          </div>
        </section>

        {/* Q&A */}
        <section className="bg-white py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-10 leading-tight">
              Common questions
            </h2>
            <div className="space-y-4">
              {QA.map((item) => (
                <div key={item.q} className="bg-white rounded-2xl p-7 border border-brand-light shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{item.q}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sources */}
        <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl text-gray-900 mb-6 leading-tight">Sources</h2>
            <ul className="space-y-3 text-gray-700 leading-relaxed">
              <li>
                <a href={NHS_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  NHS. Balance exercises.
                </a>{' '}
                Page last reviewed 7 November 2023.
              </li>
              <li>
                <a href={CDC_CHAIR_RISE_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  Centers for Disease Control and Prevention, STEADI. Chair Rise Exercise.
                </a>{' '}
                2017.
              </li>
              <li>
                <a href={CDC_WHAT_YOU_CAN_DO_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  Centers for Disease Control and Prevention, STEADI. What You Can Do to Prevent Falls.
                </a>{' '}
                2017.
              </li>
              {[COCHRANE_2019, IJERPH_2022, ERCAN_YILDIZ_2024].map((c) => (
                <li key={c.id}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {c.reference}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6" style={{ backgroundColor: '#166534' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Let a voice handle the thinking part.
            </h2>
            <p className="text-xl text-green-100 mb-9 leading-relaxed">
              Stridemind is free to download, the first strides are free to train with, and
              there is no trial that quietly turns into a charge.
            </p>
            <a
              href="https://apps.apple.com/app/id6761288997"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg"
            >
              <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download on the App Store
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
