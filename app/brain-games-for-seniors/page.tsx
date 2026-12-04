import type { Metadata } from 'next';
import Link from 'next/link';
import { CAZZOLLI_2026 } from '@/lib/citations';
import PageHero from '@/components/PageHero';
import { BrainGamesScene } from '@/components/art/Scenes';

// WHY THIS PAGE EXISTS (2026-12-03)
// Search Console showed Google already files Stridemind under brain training, and
// keyword data (DataForSEO, Google Ads, US) put the senior brain-game cluster at
// real size: "brain games for seniors" about 1,900 a month (Google groups it with
// "mind games for seniors" and "brain games for elderly"), "memory games for
// seniors" 1,600, "word games for seniors" 1,600, "free brain games for seniors"
// 1,000, "brain exercises for seniors" 590. The site had no page for any of it.
//
// WHAT IT OFFERS: real games that need no screen, no board and no app, grouped
// by the same three things the app's Library groups walks by (memory, focus,
// quick thinking), so the page is useful on its own. The twist is the same as
// /balance-exercises-for-seniors: play them on a walk. The games are classic,
// public word and number games described in our own words; none is copied from
// a puzzle book or another product.
//
// CLAIM DISCIPLINE (see /brain-training-alternatives and lib/citations.ts):
// nothing here says the games make anyone sharper, prevent decline or delay
// dementia. Practice makes you better at the game; that is all that is promised.
// The one research sentence is Cazzolli 2026's finding, worded as a ranking,
// never as "most effective".
//
// SAFETY: playing while walking means a quiet, familiar route and pausing the
// game at every crossing. That line is on the page because it is the honest
// version of the walking idea (the Orlov critique, 2026-10).

const PAGE_URL = 'https://stridemind.app/brain-games-for-seniors';
const TITLE = 'Brain Games for Seniors: 10 Free Games to Play Without a Screen';
const SUMMARY =
  'Ten free memory, word and number games for older adults that need no screen, no board and no app, with how to play each one, how to make it harder, and why playing them on a walk adds something.';

export const metadata: Metadata = {
  title: `${TITLE} | Stridemind`,
  description:
    'Ten free brain games for seniors: memory games, word games and number games you can play anywhere, with no screen or board. How to play each, and how to make it harder.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: SUMMARY,
    url: PAGE_URL,
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

type Game = {
  name: string;
  howTo: string;
  harder: string;
  // One worked example the reader can try on the spot and then reveal. A plain
  // <details> element: no JavaScript, and the answer stays in the HTML for
  // search engines and screen readers.
  tryIt?: { prompt: string; answer: string };
};

type Group = {
  title: string;
  // Each group has its own colour (memory honey, words teal, numbers green) so
  // the page reads as three kinds of game at a glance, not ten grey boxes.
  theme: Theme;
  intro: string;
  games: Game[];
};

const GROUPS: Group[] = [
  {
    title: 'Memory games',
    theme: 'honey',
    intro: 'These ask you to hold something in mind and bring it back a little later.',
    games: [
      {
        name: 'The market list',
        howTo:
          'Say "I went to the market and bought apples." Then repeat the whole list and add one item each round: apples and bread, then apples, bread and cheese. Keep going until you miss one.',
        harder: 'Go in alphabetical order, so each new item starts with the next letter.',
      },
      {
        name: 'Phone number hold',
        howTo:
          'Read or hear a seven-digit number once. Wait for a full minute while you think about something else, then say it back.',
        harder: 'Say it back in reverse order, or stretch the wait to three minutes.',
      },
      {
        name: 'What was on the table',
        howTo:
          'Before you leave the house, name five things on your kitchen table. Halfway through your walk or your afternoon, name them again from memory.',
        harder: 'Name them in the order they sat, from left to right.',
      },
    ],
  },
  {
    title: 'Word games',
    theme: 'teal',
    intro: 'These ask you to search your vocabulary quickly and stay on task.',
    games: [
      {
        name: 'Alphabet animals',
        howTo: 'Name an animal for every letter from A to Z. Aardvark, bear, cat, and onward.',
        harder: 'Switch the category halfway through, to foods or cities, without restarting the alphabet.',
      },
      {
        name: 'Word chain',
        howTo:
          'Say a word, then a word that starts with its last letter: garden, nest, table, egg. See how long the chain lasts before you get stuck.',
        harder: 'Keep every word in one category, such as countries or things in a kitchen.',
      },
      {
        name: 'One minute, one category',
        howTo:
          'Pick a category, such as vegetables, rivers or song titles, and name as many as you can in one minute. Write down your count to beat next time.',
        harder: 'Only count answers with two syllables or more.',
      },
      {
        name: 'Backwards spelling',
        howTo: 'Spell five-letter words backwards out loud: house becomes E, S, U, O, H.',
        harder: 'Move up to six- and seven-letter words.',
        tryIt: { prompt: 'Spell GARDEN backwards.', answer: 'N, E, D, R, A, G.' },
      },
    ],
  },
  {
    title: 'Number and quick-thinking games',
    theme: 'green',
    intro: 'These ask you to work something out in your head and keep your place.',
    games: [
      {
        name: 'Count back in threes',
        howTo: 'Start at 100 and count backwards in threes: 97, 94, 91, and so on, to the lowest number you can reach.',
        harder: 'Count back in sevens instead, or start at a less round number such as 143.',
        tryIt: { prompt: 'Start at 100. Where are you after five steps?', answer: '85. The steps are 97, 94, 91, 88 and 85.' },
      },
      {
        name: 'Which is bigger',
        howTo:
          'Ask yourself, or a friend, quick comparisons and answer fast: which is bigger, half of 90 or a third of 150? Which is longer, a full day or a thousand minutes?',
        harder: 'Give yourself a three-second limit for each answer.',
        tryIt: {
          prompt: 'Which is bigger: a quarter of 80, or a third of 75?',
          answer: 'A third of 75. It is 25, and a quarter of 80 is 20.',
        },
      },
      {
        name: 'Making change',
        howTo:
          'Pick a price, such as $3.65, and work out the change from a $10 bill in your head. Then do it the shopkeeper\'s way, counting up from the price.',
        harder: 'Buy two items and pay with a $20.',
        tryIt: {
          prompt: 'Something costs $3.65 and you pay with a $10 bill. What is your change?',
          answer: '$6.35. Counting up, 35 cents takes you to $4, and $6 more takes you to $10.',
        },
      },
    ],
  },
];

type Theme = 'honey' | 'teal' | 'green';

const THEMES: Record<Theme, { band: string; tile: string; accent: string; ring: string }> = {
  honey: { band: 'bg-[#FDF6E7]', tile: 'bg-[#E0A53A]', accent: 'text-[#9A6A16]', ring: 'border-[#F3DFB4]' },
  teal: { band: 'bg-[#EAF4F3]', tile: 'bg-[#2F7F7A]', accent: 'text-[#22605C]', ring: 'border-[#CBE3E1]' },
  green: { band: 'bg-brand-muted', tile: 'bg-brand', accent: 'text-brand', ring: 'border-brand-light' },
};

// A small drawn glyph per game, so each card can be told apart before reading.
// Keyed by game name; a game without one simply shows its number.
const ICONS: Record<string, React.ReactNode> = {
  'The market list': <path d="M10 7h10M10 12h10M10 17h10M4 7l1.5 1.5L8 6M4 12l1.5 1.5L8 11M4.5 17h2" />,
  'Phone number hold': (
    <>
      {[6, 12, 18].map((cy) => [6, 12, 18].map((cx) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={1.6} fill="currentColor" stroke="none" />))}
    </>
  ),
  'What was on the table': <path d="M3 13h18M6 13v7M18 13v7M7 13V9h4v4M15.5 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />,
  'Alphabet animals': <path d="M3 19l5-14 5 14M5 14h6M15 9h5l-5 10h5" />,
  'Word chain': (
    <path d="M10 14a4 4 0 0 1 0-5.6l2-2a4 4 0 0 1 5.6 5.6l-1.2 1.2M14 10a4 4 0 0 1 0 5.6l-2 2a4 4 0 0 1-5.6-5.6l1.2-1.2" />
  ),
  'One minute, one category': <path d="M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 2.5M10 2h4" />,
  'Backwards spelling': <path d="M20 12H5M10 7l-5 5 5 5" />,
  'Count back in threes': <path d="M3 6h5v4h5v4h5v4h3" />,
  'Which is bigger': <path d="M12 4v16M7 20h10M4 8h16M4 8l-2.5 6h5zM20 8l-2.5 6h5z" />,
  'Making change': <path d="M9 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM15.5 19a5 5 0 1 0-1-9.9M9 8v4" />,
};

const QA = [
  {
    q: 'What are good brain games for seniors?',
    a: 'Games that make you hold, search for or work something out in your head are a good fit, and many need no equipment at all. Memory games like the market list, word games like alphabet animals and word chains, and number games like counting back in threes can all be played anywhere, alone or with someone.',
  },
  {
    q: 'Are there free brain games for seniors?',
    a: 'Yes. Every game on this page is free and needs no screen, no board and no app. They are classic word and number games that have been played for generations, and you can start one right now.',
  },
  {
    q: 'What are some memory games for seniors?',
    a: 'The market list, where you repeat a growing list of items, is the classic. Holding a phone number in mind for a minute and naming what was on your kitchen table later in the day are two more. Each one has a harder version once it feels easy.',
  },
  {
    q: 'Do brain games actually help?',
    a: 'Playing a game regularly reliably makes you better at that game. Whether the improvement spreads to the rest of daily life is debated by researchers, and no game on this page promises that. Our page on brain training apps that actually work sets out the research fairly.',
  },
  {
    q: 'Can brain games prevent dementia?',
    a: 'No game has been shown to prevent dementia, and Stridemind makes no such claim. Games are a good way to spend some time thinking hard, and that is the honest case for them. If you are worried about your memory, the right first step is your doctor.',
  },
  {
    q: 'Why play brain games while walking?',
    a: `Because thinking while moving is a different skill from thinking while sitting, and it is the one daily life asks for. ${CAZZOLLI_2026.finding} Choose a quiet, familiar route and pause the game whenever you cross a road.`,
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
  citation: [CAZZOLLI_2026.reference],
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
    { '@type': 'ListItem', position: 2, name: 'Brain Games for Seniors' },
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

export default function BrainGamesPage() {
  let count = 0;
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
        {/* Hero: the page's idea as a picture beside the opening answer. The
            paragraph still stands alone as a complete answer if lifted out. */}
        <PageHero badge="No Screen Needed" title="Brain games for seniors you can play anywhere" art={<BrainGamesScene />}>
          <p>
              The best brain games for seniors are often the oldest ones. The ten below are memory,
              word and number games that need no screen, no board and no app. Each comes with a
              harder version for when it starts to feel easy. You can play them in a chair, with a
              grandchild, or on a walk, which is where they get most interesting.
          </p>
        </PageHero>

        {/* The games, one coloured band per kind of game. */}
        {GROUPS.map((group) => {
          const t = THEMES[group.theme];
          return (
            <section key={group.title} className={`${t.band} py-16 sm:py-20 px-6`}>
              <div className="max-w-3xl mx-auto">
                <p className={`text-sm font-semibold uppercase tracking-wider mb-2 ${t.accent}`}>
                  {group.games.length} games
                </p>
                <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-3 leading-tight">{group.title}</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-10">{group.intro}</p>
                <div className="space-y-5">
                  {group.games.map((game) => {
                    count += 1;
                    return (
                      <div
                        key={game.name}
                        className={`bg-white rounded-3xl p-6 sm:p-8 border ${t.ring} shadow-sm flex gap-5 sm:gap-6`}
                      >
                        <div
                          className={`${t.tile} w-14 h-14 sm:w-16 sm:h-16 rounded-3xl flex-shrink-0 flex items-center justify-center text-white shadow-sm`}
                          aria-hidden="true"
                        >
                          {ICONS[game.name] ? (
                            <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                              {ICONS[game.name]}
                            </svg>
                          ) : (
                            <span className="text-2xl font-bold">{count}</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-snug">
                            <span className={`${t.accent} mr-1`}>{count}.</span> {game.name}
                          </h3>
                          <p className="text-lg text-gray-700 leading-relaxed mb-3">{game.howTo}</p>
                          <p className="text-gray-800 leading-relaxed">
                            <span className="font-semibold">Make it harder: </span>
                            {game.harder}
                          </p>
                          {game.tryIt && (
                            <details className={`group mt-5 rounded-3xl border ${t.ring} ${t.band}`}>
                              <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-4 flex items-center justify-between gap-4">
                                <span className="text-lg text-gray-900">
                                  <span className={`font-semibold ${t.accent}`}>Try one now: </span>
                                  {game.tryIt.prompt}
                                </span>
                                <span className={`flex-shrink-0 text-sm font-semibold ${t.accent} group-open:hidden`}>Show answer</span>
                                <span className={`flex-shrink-0 text-sm font-semibold ${t.accent} hidden group-open:inline`}>Hide</span>
                              </summary>
                              <p className="px-5 pb-5 text-lg text-gray-800 leading-relaxed">{game.tryIt.answer}</p>
                            </details>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

        {/* The twist */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              Take them for a walk
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Most brain games are played sitting still. Real life rarely asks you to think that way.
              You remember a shopping list while you push a cart, and you add up prices while you walk
              to the checkout. Playing these games on a walk practises that combination: thinking while your
              body is busy too.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Researchers have studied this kind of training for years. {CAZZOLLI_2026.finding} That
              finding comes from a 2026 analysis of 87 randomised trials.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              If you try it, keep it safe. Choose a quiet, familiar route, play at a pace that leaves
              your walking comfortable, and pause the game whenever you cross a road. The walking always
              comes first. For the honest version of what brain games can and cannot do, read{' '}
              <Link href="/brain-training-alternatives" className="text-brand underline">
                brain training apps that actually work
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
              Stridemind plays games like these to you through your headphones while you walk. A calm
              voice sets each round, gives you time to think, and moves on, so there is nothing to
              read, tap or keep score of, and your phone stays in your pocket. Walks are grouped by
              memory, focus and quick thinking, the same way this page is.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              It is a wellness app, not a medical device. It makes no claim about preventing memory
              loss or dementia, and no trial has tested Stridemind itself.
            </p>
          </div>
        </section>

        {/* Q&A */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-10 leading-tight">
              Common questions
            </h2>
            <div className="space-y-4">
              {QA.map((item) => (
                <div key={item.q} className="bg-white rounded-3xl p-7 border border-brand-light shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{item.q}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Source */}
        <section className="bg-brand-muted py-12 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl text-gray-900 mb-4 leading-tight">Source</h2>
            <p className="text-gray-700 leading-relaxed">
              <a href={CAZZOLLI_2026.url} target="_blank" rel="noopener noreferrer" className="underline">
                {CAZZOLLI_2026.reference}
              </a>
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6" style={{ backgroundColor: '#3D6B35' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Let a voice run the game.
            </h2>
            <p className="text-xl text-green-100 mb-9 leading-relaxed">
              Stridemind is free to download, the first strides are free to train with, and there is
              no trial that quietly turns into a charge.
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
