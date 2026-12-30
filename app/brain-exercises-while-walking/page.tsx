import type { Metadata } from 'next';
import Link from 'next/link';
import { CAZZOLLI_2026 } from '@/lib/citations';
import PageHero from '@/components/PageHero';
import StoreButtons from '@/components/StoreButtons';

// WHY THIS PAGE EXISTS (2026-12-25)
// Thinking while walking is what the app does, and no page here was about it. It
// is the one to link from emails and pitches and for AI answers to cite. Keyword
// data on 2026-12-04 (DataForSEO, US) had no measurable monthly volume for any
// "... while walking" phrase, so don't read a low visit count as a failure of the
// copy, and don't build more pages on these phrases expecting search visits.
//
// WHY IT IS SHORT (owner, 2026-12-29: "too convoluted"): it had twelve sections,
// about 1,700 words, and nine exercises with a harder version, an indoor version
// and a quiz each. Now it is something to press play on, six exercises of two
// sentences, safety, one paragraph of research and the app. Before adding a
// section, take one out. The street exercises (house numbers, signs), the common
// questions and the harder versions were removed on purpose.
//
// EVERY EXERCISE WORKS ANYWHERE (owner, 2026-12-29): a walk can be a hallway or a
// treadmill, and in cold months it often is. One that needs a street doesn't
// belong here, because it would need a second version for indoors.
//
// CLAIM DISCIPLINE: "ranked highest", never "best" or "most effective"
// (CAZZOLLI_2026 in lib/citations.ts says why), and nothing about preventing
// decline. SAFETY stays on the page however short it gets, because the reader is
// about to walk while thinking about something else.

const PAGE_URL = 'https://stridemind.app/brain-exercises-while-walking';
const TITLE = 'Brain Exercises to Do While Walking: 6 for Your Next Walk';
const DESCRIPTION =
  'Six simple brain exercises to do while walking, outside, in a hallway or on a treadmill, and a video of five walking games you can follow along with.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

// Two sentences each, so one can be read once and remembered on the walk.
const EXERCISES = [
  {
    name: 'Carry a short list',
    howTo:
      'Choose four things you need to buy or do this week and say them out loud once. Say them again when your walk is over.',
  },
  {
    name: 'Twenty-second lists',
    howTo:
      'Choose a group, such as vegetables or animals, and name as many as you can in about twenty seconds. Walk for a minute, then choose another.',
  },
  {
    name: 'Count back in fours',
    howTo:
      'Start at 90 and keep taking away four, saying each number as you go. If you lose your place, pick any number and carry on.',
  },
  {
    name: 'The clock ahead',
    howTo:
      'Look at the time, then work out what it will be after a 35-minute walk and a 25-minute coffee. Change the numbers and try it again.',
  },
  {
    name: 'Three counts at once',
    howTo:
      'Choose three things to look or listen for, such as doors, dogs or a word on the radio. Keep a separate count of each one until you finish.',
  },
  {
    name: 'Tell the walk back',
    howTo:
      'When you finish, name five things you saw, heard or thought about on the way. Try to say them in the order they came.',
  },
];

const TILES = ['bg-[#E0A53A]', 'bg-[#2F7F7A]', 'bg-brand'];

const SAFETY = [
  'Outside, choose a quiet, even route that you already know, and stop the exercise at every crossing.',
  'Indoors, clear away anything you could trip on. On a treadmill, keep to a slow speed you are used to and stay close enough to hold the rail.',
  'If you feel unsteady, let the thinking go and just walk. If you have had a recent fall, or have a condition that affects your balance, talk with your doctor first.',
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { '@id': 'https://stridemind.app/#website' },
    about: { '@id': 'https://stridemind.app/#app' },
    citation: [CAZZOLLI_2026.reference],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
      { '@type': 'ListItem', position: 2, name: 'Brain Exercises While Walking' },
    ],
  },
];

const LINK = 'text-brand underline underline-offset-2 hover:text-brand-dark';

// WHY embedded and not a link (owner, 2026-12-29): the player here shows no view
// count, and the walking side can be tried without installing. WHY it starts at
// 3:07: that is the first game. #follow-along is the address given out in emails,
// so keep the id.
function FollowAlong() {
  return (
    <div id="follow-along" className="scroll-mt-28">
      <div className="aspect-video rounded-3xl overflow-hidden border border-[#CBE3E1] shadow-lg bg-black">
        <iframe
          className="w-full h-full"
          src="https://www.youtube-nocookie.com/embed/Jp1AiPHLGzw?start=187&rel=0"
          title="Five brain games to play while walking, a follow-along video"
          allow="encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <p className="mt-4 text-lg text-gray-600 leading-relaxed text-center">
        Press play and follow along with five walking games. You only need to listen.
      </p>
    </div>
  );
}

export default function WalkingBrainExercisesPage() {
  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <div className="pt-24">
        <PageHero badge="On a walk" title="Brain exercises to do while walking" art={<FollowAlong />}>
          <p>Try these on your next walk, outside, in a hallway or on a treadmill.</p>
        </PageHero>

        <section className="bg-brand-muted py-16 sm:py-20 px-6 border-b border-brand-light">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-10 leading-tight">
              Six you can do on your own
            </h2>
            <ol className="grid gap-5 md:grid-cols-2 list-none">
              {EXERCISES.map((ex, i) => (
                <li key={ex.name} className="bg-white rounded-3xl p-6 sm:p-7 border border-brand-light shadow-sm flex gap-5">
                  <span
                    className={`${TILES[i % TILES.length]} w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xl font-bold`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 leading-snug">{ex.name}</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">{ex.howTo}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-canvas py-16 px-6 border-b border-gray-100">
          <div className="max-w-5xl mx-auto grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl text-gray-900 mb-4 leading-tight">Walk safely</h2>
              <ul className="space-y-3 text-lg text-gray-700 leading-relaxed list-disc pl-5">
                {SAFETY.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl text-gray-900 mb-4 leading-tight">Why think while you walk?</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {CAZZOLLI_2026.finding} That comes from{' '}
                <a href={CAZZOLLI_2026.url} target="_blank" rel="noopener noreferrer" className={LINK}>
                  a 2026 analysis of 87 trials
                </a>
                , which included dance and tai chi as well as walking. Its lead over thinking
                exercises done alone was too small to be certain about, and it does not show that
                any exercise prevents memory loss. There is more on our{' '}
                <Link href="/science" className={LINK}>science page</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 px-6" style={{ backgroundColor: '#3D6B35' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Let someone else ask the questions.
            </h2>
            <p className="text-xl text-green-100 mb-9 leading-relaxed">
              Stridemind gives you thinking tasks through your headphones while you walk, and your
              phone stays in your pocket. It is free to download on the App Store and Google Play.
            </p>
            <StoreButtons buttonClassName="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg" />
          </div>
        </section>
      </div>
    </>
  );
}
