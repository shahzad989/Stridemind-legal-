import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { FamilyScene } from '@/components/art/Scenes';
import StoreButtons from '@/components/StoreButtons';

export const metadata: Metadata = {
  title: 'Help a Parent Lower Their Fall Risk | Stridemind',
  // Plain apostrophes here: these are JS strings, not JSX, so an HTML entity
  // would render literally in the meta tags.
  description:
    "For adult children and caregivers: what actually lowers a parent's fall risk, why constant caution backfires, and how to help with dignity.",
  alternates: { canonical: 'https://stridemind.app/for-families' },
  openGraph: {
    title: 'Help a Parent Lower Their Fall Risk | Stridemind for Families',
    description:
      "What actually lowers a parent's fall risk, why constant caution backfires, and how to help without taking over.",
    url: 'https://stridemind.app/for-families',
    // See app/science/page.tsx: the root OG image does not cascade here.
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

// The slug and nav label say "families" rather than "caregivers" on purpose:
// adult children in the early-worry stage do not self-identify as caregivers,
// and a parent seeing "For Caregivers" in the nav of an app made for them
// reads as being labeled. The caregiver search terms live in the metadata
// and body copy instead, where they belong.
const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://stridemind.app/for-families#webpage',
  url: 'https://stridemind.app/for-families',
  name: 'Stridemind for Families — Help a Parent Lower Their Fall Risk',
  description:
    'A guide for adult children and caregivers: the evidence on lowering fall risk in older adults, why fear-driven caution backfires, and how to introduce training with dignity.',
  isPartOf: { '@id': 'https://stridemind.app/#website' },
  about: { '@id': 'https://stridemind.app/#app' },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
    { '@type': 'ListItem', position: 2, name: 'For Families' },
  ],
};

// Figures restate the verified citations recorded in lib/citations.ts; do not
// strengthen them, and do not restate them from memory.
//
// The first stat used to read "23%" sourced to "108 trials, 23,407
// participants". Both numbers were real and they did not belong together: the
// 108 trials are the whole Cochrane review, while the 23% is pooled from 59 of
// them. The figure below is the balance-and-functional-exercise result with its
// own denominator, which is both correct and the closer analogue to what this
// page is describing.
const EVIDENCE = [
  {
    stat: '24%',
    label: 'Fewer falls from exercise programmes built around balance and everyday movement',
    source: 'Cochrane review, 39 studies with 7,920 participants (Sherrington et al., 2019)',
  },
  {
    stat: '44',
    label: 'Trials in the 2025 meta-analysis finding dual-task training improves balance and mobility',
    source: 'European Geriatric Medicine, 2025 (2,782 older adults)',
  },
  {
    stat: '42%',
    label: 'Lower fall rate when cognitive challenges were added to otherwise identical treadmill training',
    source: 'V-TIME randomized trial, The Lancet, 2016 (302 participants)',
  },
];

const INTRO_STEPS = [
  {
    number: '01',
    title: 'Talk about strength, not risk',
    body: 'Training is something athletes do, and it is something your parent can do. "This keeps you strong and sharp" lands where "I worry about you falling" does not.',
  },
  {
    number: '02',
    title: 'Make it shared, not assigned',
    body: 'A standing walk together, even one where you keep them company by phone, feels completely different from a printed list of precautions left on the counter.',
  },
  {
    number: '03',
    title: 'Let them own it',
    body: 'Offer it once, warmly, and then step back. Their practice, their progress, their story to tell you. The monthly check-in gives them something real to report.',
  },
];

// 2026-12-04: rewritten to the app as it is now (story chapters, home sessions,
// nine free strides). Facts come from the app repo's lib/storyShelf.ts,
// lib/homeSessions.ts and migration 057.
const WHAT_THEY_GET = [
  {
    title: 'As easy as a podcast',
    body: 'They press play, put the phone in a pocket, and walk. There is nothing they need to watch or tap on the way. They can also keep their own podcast, audiobook or music, and Stridemind will pause it or lower it for a short thinking task every few minutes.',
  },
  {
    title: 'Company on the way',
    body: 'Walt, June and their dog Biscuit take a trip through San Francisco and Boston, and every walk moves them along. New story chapters open as your parent goes, and June sends postcards from along the way.',
  },
  {
    title: 'Something for days indoors',
    body: 'Nine sessions can be done at home, sitting down or standing at the kitchen counter. They are an easy place to begin for someone who is not ready to head out.',
  },
  {
    title: 'Free to start, with nothing hidden',
    body: "Striddle, a new mystery every day, is free, along with five practice questions a day, Walt's Time Machine (a game to play on a walk or at home), two home sessions and the first chapter of the story. The yearly plan starts with a 7-day free trial, and the app shows the price and the date it ends before they start it, so cancelling in time costs nothing.",
  },
  {
    title: 'Progress they can see',
    body: 'A short monthly check-in shows how their thinking holds up while they move, explained in plain language. It is theirs to share with you, or not.',
  },
  {
    title: 'Made with respect',
    body: 'The voices are calm, the pace is their own, and most sessions take ten minutes or less. It is designed for adults 55 and over, on iPhone and Android.',
  },
];

export default function ForFamiliesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="pt-24">
        {/* Hero: the page's idea as a picture beside the opening answer. The
            paragraph still stands alone as a complete answer if lifted out. */}
        <PageHero badge="For Families" title="You want them safe. They want to stay themselves." art={<FamilyScene />}>
          <p>
              If you are here because a parent has slowed down, started reaching for the wall on
              the stairs, or already had a fall, this page is for you. Here is what the research
              says actually lowers fall risk, and how to offer help without taking anything away
              from them.
          </p>
        </PageHero>

        {/* Evidence */}
        <section className="bg-brand-muted py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-4">
                Movement works better than worry.
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                The strongest evidence in fall prevention is not about railings or reminders. It
                is about training, and the newest research says training the mind and body
                together works best of all.
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              {EVIDENCE.map((item) => (
                <div key={item.stat} className="card p-7 text-center flex flex-col">
                  <p className="font-display text-5xl font-bold text-brand mb-3">{item.stat}</p>
                  <p className="text-gray-700 leading-snug flex-1">{item.label}</p>
                  <p className="text-sm text-gray-600 italic mt-3">{item.source}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-base text-gray-600">
              Every figure above is quoted from the peer-reviewed papers on{' '}
              <Link href="/science" className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors">
                our science page
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Fear backfires */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 leading-tight mb-5">
              Why &ldquo;just be careful&rdquo; backfires
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              The most natural thing to say to a parent is some version of &ldquo;please be
              careful.&rdquo; Said too often, it does the opposite of what you hope. After a fall,
              or after enough warnings, many older adults develop a lasting fear of falling. They
              walk less, go out less, and accept less of life, and the inactivity weakens exactly
              the systems that were keeping them safe.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              The research on this is pointed. In a multicenter trial of 481 older adults at fall
              risk, combined motor and cognitive training significantly reduced fear-of-falling
              scores, while cognitive training alone did not. Confidence came back through
              training, not through caution.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We wrote a fuller guide on this, including scripts for the conversation itself, in{' '}
              <Link href="/blog/help-a-parent-lower-fall-risk" className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors">
                How to Help a Parent Lower Their Risk of Falling, Without Taking Over
              </Link>
              .{' '}
              You can also try our{' '}
              <Link href="/balance-exercises-for-seniors" className="text-brand underline underline-offset-2 hover:text-brand-dark">
                balance exercises
              </Link>{' '}
              and{' '}
              <Link href="/brain-games-for-seniors" className="text-brand underline underline-offset-2 hover:text-brand-dark">
                brain games
              </Link>{' '}
              together.
            </p>
          </div>
        </section>

        {/* What they get */}
        <section className="bg-brand-muted py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-4">
                What Stridemind gives them
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Audio that gives their mind something good to do during an ordinary walk, built
                on the same dual-task method the research above studied.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {WHAT_THEY_GET.map((item) => (
                <div key={item.title} className="card p-7">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How to bring it up */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 leading-tight mb-10 text-center">
              How to bring it up
            </h2>
            <div className="space-y-6">
              {INTRO_STEPS.map((step) => (
                <div key={step.number} className="flex gap-5 items-start">
                  <p className="text-sm font-bold text-brand uppercase tracking-widest pt-1.5 flex-shrink-0">
                    {step.number}
                  </p>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-lg text-gray-600 leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 mt-10">
              <p className="text-base text-gray-600 leading-relaxed">
                One honest note. Stridemind is a wellness app, not a medical device. If your
                parent has a diagnosed balance condition or a recent fall behind them, the right
                first step is a conversation with their physician or physical therapist. If it helps to know what that
                appointment involves, we explain{' '}
                <Link
                  href="/fall-risk-screening"
                  className="text-brand underline underline-offset-2 hover:text-brand-dark"
                >
                  what happens in a fall risk screening
                </Link>{' '}
                and what the results mean.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-20 px-6 overflow-hidden" style={{ backgroundColor: '#3D6B35' }}>
          <div className="relative max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Their next walk can be the first one.
            </h2>
            <p className="text-xl text-green-100 mb-9 leading-relaxed">
              The app is free to download on iPhone and Android, there is plenty to try without paying, and
              the yearly plan's free trial says up front what it costs afterwards. Send them the link, or set
              it up together on your next visit.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <StoreButtons
                className="flex flex-col sm:flex-row items-center justify-center gap-3"
                buttonClassName="btn btn-cream !gap-2"
              />
              {/* No-backend share path: opens the visitor's own mail app with
                  the page link, which suits how this generation actually
                  shares things. */}
              <a
                href="mailto:?subject=Thought%20of%20you%20for%20this&body=I%20came%20across%20this%20and%20thought%20of%20you.%20It%20turns%20a%20normal%20walk%20into%20brain%20training%2C%20and%20it%20is%20backed%20by%20real%20research%3A%20https%3A%2F%2Fstridemind.app"
                className="text-sm font-semibold text-green-100 underline underline-offset-2 hover:text-white transition-colors"
              >
                Email this to someone
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
