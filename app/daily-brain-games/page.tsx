import type { Metadata } from 'next';
import Link from 'next/link';
import { EGM_2025 } from '@/lib/citations';
import PageHero from '@/components/PageHero';
import { StriddleScene } from '@/components/art/Scenes';
import StoreButtons from '@/components/StoreButtons';
import { THEMED_DAYS } from '@/lib/themedDays';

// WHY THIS PAGE EXISTS (2026-12-14)
// The app has led with Striddle, its daily brain game, since 2026-12-08, and the
// site had no page about it. Keyword data (DataForSEO, Google Ads, US) showed
// "daily brain games" climbing fast with little competition (390 a month in
// September, 1,000 in October, 1,900 in November) and "free brain games for
// adults" at 2,400 a month, also low competition. Search Console had zero
// impressions for either. The owner asked for the page in the same session as
// the AI-search check ("still not recommended in ChatGPT, Gemini, Claude").
//
// KEYWORDS: "daily brain games" is in the slug, title, H1 and first sentence;
// "free brain games for adults" is the second phrase, used once in the title and
// in a heading, never stuffed. "Adults", not "seniors": the owner's rule is no
// age labels in copy (2026-12-05), and "brain games for adults" is searched 3.5
// times as often as "brain games for seniors".
//
// TRY ONE NOW: a whole themed Striddle, breakfast, so the page lets a reader
// play before downloading. WHY one theme (owner, 2026-12-15): Striddle days are
// moving to one open theme each, which Walt names up front ("Today's Striddle is
// all about breakfast"), and the owner is pitching outlets that will click
// through here; a sample of three unrelated bank questions no longer showed what
// a day feels like. Questions 1 to 4 are the breakfast sample day in the app
// repo's docs/game-banks/themed-days.md (riddle, listen and count, lists, money),
// question 5 is the voiced "name as many" breakfast topic (bonus-round.md,
// target five). Plain <details> elements: no JavaScript, and the answers stay in
// the HTML for search engines and screen readers.
//
// CLAIM DISCIPLINE: practice makes you better at the questions; nothing here
// says Striddle makes anyone sharper or prevents decline. The one research line
// is about thinking while walking (dual-task training), never about the game
// played sitting down.

const PAGE_URL = 'https://stridemind.app/daily-brain-games';
const TITLE = 'Daily Brain Games: Striddle, Five Free Questions You Play Out Loud';
const DESCRIPTION =
  'Striddle is a free daily brain game for adults: five spoken questions a day on one theme, the same for everyone, answered on a walk or from your chair. Try a whole one now.';

export const metadata: Metadata = {
  title: `${TITLE} | Stridemind`,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

const THEME = 'Breakfast';

const SAMPLES = [
  {
    kind: '1. A riddle',
    prompt: 'I come in a box, you pour me into a bowl, and you add milk. What am I?',
    answer: 'Cereal.',
  },
  {
    kind: '2. Listen and count',
    prompt:
      'Listen for the word egg. Walt cracked an egg, June boiled an egg, and Biscuit stole an egg off the plate while nobody was looking. How many times did I say it?',
    answer: 'Three times.',
  },
  {
    kind: '3. A list',
    prompt:
      "June's breakfast table had toast, jam, honey, cereal and orange juice. What came just after the jam?",
    // WHY jam, not honey: "after the honey" made the answer cereal, the same
    // as the riddle's, and two questions with one answer reads as careless.
    answer: 'Honey.',
  },
  {
    kind: '4. A money question',
    prompt:
      'You buy three croissants at ninety cents each and a coffee at a dollar fifty. You pay with five dollars. How many cents do you get back?',
    answer:
      'Eighty cents. The croissants come to two dollars seventy, the coffee makes it four dollars twenty, and five dollars minus four twenty is eighty cents.',
  },
  {
    kind: '5. Name as many',
    prompt: 'Name as many breakfast foods as you can. Get five for the point. You have twenty seconds. Go.',
    answer:
      'Anything you would eat or drink at breakfast counts: toast, eggs, cereal, porridge, bacon, yogurt, fruit, coffee, tea, juice and many more. In the app, the phone counts the different ones it hears, and five or more gets the point.',
  },
];

const HOW = [
  {
    title: 'Five questions on one theme, new every day',
    body: 'Every day there is a new Striddle, and everyone gets the same five. Walt names the day\'s theme first, like breakfast or the beach, and every question is about it. It starts easy and gets properly hard, and the last question asks you to name as many as you can in twenty seconds.',
  },
  {
    title: 'You hear them, you never read them',
    body: 'Walt, the voice of the game, reads each question and gives you time to think. You say the answer out loud, or keep it in your head. Nothing needs tapping.',
  },
  {
    title: 'On a walk or from your chair',
    body: 'Play it with your phone in your pocket on a walk, or sitting down at home. Played on a walk, it is thinking and moving at the same time.',
  },
  {
    title: 'Everyday words, honest difficulty',
    body: 'Riddles, money, which is more, opposites, pairs, picture it and more. The questions use everyday words, so nobody is caught out by a fact they never learned. Hard means effort.',
  },
  {
    title: 'A training path for every kind of question',
    body: 'The app keeps a row for each kind of question and shows the level you have reached, worked out from your answers. A level, once reached, is never taken away.',
  },
];

const QA = [
  {
    q: 'Is Striddle free?',
    a: 'Yes. Striddle is free every day, on iPhone and Android, with no account needed to start. Premium adds practice rounds at your level after Striddle, every past Striddle, and the rest of the app.',
  },
  {
    q: 'Is it like Wordle?',
    a: 'In one way: everyone gets the same puzzle each day, so you can compare notes with family and friends. The difference is that Striddle is five spoken questions of different kinds rather than one word on a grid, and you never need to look at a screen.',
  },
  {
    q: 'Do I have to answer out loud?',
    a: 'No. You can play the whole game in your head. Answering out loud is optional and stays off until you choose it; then the app can tell you whether you got each one.',
  },
  {
    q: 'How hard are the questions?',
    a: 'They climb from easy to properly hard within the five. They are written for everyone: no films, quotes or obscure facts, only things anyone meets in daily life, with the difficulty coming from the thinking.',
  },
  {
    q: 'What are some free brain games for adults without an app?',
    a: 'Plenty of good ones need nothing at all: counting back in sevens, naming an item for each letter of the alphabet, or holding a shopping list in your head. Our page of ten screen-free brain games explains how to play each one.',
  },
];

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${PAGE_URL}#webpage`,
  url: PAGE_URL,
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { '@id': 'https://stridemind.app/#website' },
  about: { '@id': 'https://stridemind.app/#app' },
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

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
    { '@type': 'ListItem', position: 2, name: 'Daily Brain Games' },
  ],
};

export default function DailyBrainGamesPage() {
  return (
    <>
      {[webPageJsonLd, faqJsonLd, breadcrumbJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="pt-24">
        <PageHero badge="Striddle" title="Daily brain games you play out loud" art={<StriddleScene />}>
          <p>
            Daily brain games work best when they are short, new every day, and the same for
            everyone. Striddle is ours: five spoken questions a day on one theme, from easy to properly hard,
            that you answer on a walk with your phone in your pocket or from your chair. It is free
            every day.
          </p>
        </PageHero>

        {/* Try one now */}
        <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              Try a whole Striddle: {THEME.toLowerCase()}.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              In the app, Walt opens with &ldquo;Today&rsquo;s Striddle is all about
              breakfast&rdquo; and reads each question to you. Here, read one, look away, and
              answer it in your head before you open the answer.
            </p>
            <div className="space-y-4">
              {SAMPLES.map((s) => (
                <details key={s.kind} className="group rounded-3xl border border-brand-light bg-white shadow-sm">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-6 py-5 flex items-start justify-between gap-4">
                    <span className="text-lg text-gray-900 leading-relaxed">
                      <span className="block text-sm font-semibold text-brand uppercase tracking-wider mb-1">{s.kind}</span>
                      {s.prompt}
                    </span>
                    <span className="flex-shrink-0 pt-6 text-sm font-semibold text-brand group-open:hidden">Show answer</span>
                    <span className="flex-shrink-0 pt-6 text-sm font-semibold text-brand hidden group-open:inline">Hide</span>
                  </summary>
                  <p className="px-6 pb-6 text-lg text-gray-800 leading-relaxed">{s.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Every theme (2026-12-15): one playable page per themed day, linked
            here so the main page passes its weight to them and readers who
            finish breakfast have thirty more. See [theme]/page.tsx for why. */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              Every theme, with answers.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Thirty themed days, five questions each, to play alone or read aloud to a group.
            </p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2">
              {THEMED_DAYS.map((d) => (
                <li key={d.slug}>
                  <Link href={`/daily-brain-games/${d.slug}`} className="text-brand underline underline-offset-2 hover:text-brand-dark">
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How Striddle works */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-8 leading-tight">
              How Striddle works.
            </h2>
            <ol className="space-y-5">
              {HOW.map((h, i) => (
                <li key={h.title} className="flex gap-5">
                  <span
                    className="flex-shrink-0 w-11 h-11 rounded-full bg-brand text-white font-bold text-lg flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{h.title}</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">{h.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why on a walk */}
        <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              Why play it on a walk.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Sitting down, Striddle is a good daily puzzle. On a walk, it becomes something more
              useful: thinking while your body is busy, which is what everyday life asks of you at
              a crossing or in a busy shop. Researchers call it dual-task training.
            </p>
            <div className="bg-white rounded-3xl p-7 border-l-4 border-brand">
              <p className="text-lg text-gray-800 leading-relaxed mb-3 font-medium">{EGM_2025.finding}</p>
              <p className="text-sm text-gray-500 italic">
                {EGM_2025.authors} {EGM_2025.journal}, {EGM_2025.year}.
              </p>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mt-6">
              That research is about training programmes in general, not about Striddle, and it
              does not show that any game prevents memory loss. Choose a quiet, familiar route,
              and pause at every crossing. More on the evidence is on our{' '}
              <Link href="/science" className="text-brand underline underline-offset-2 hover:text-brand-dark">
                science page
              </Link>
              , and if you are comparing apps, see{' '}
              <Link
                href="/brain-training-alternatives"
                className="text-brand underline underline-offset-2 hover:text-brand-dark"
              >
                brain training apps side by side
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Free brain games for adults + FAQ */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              Free brain games for adults: common questions
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
              Striddle is one free brain game a day. For more you can play anywhere with no app at
              all, try our{' '}
              <Link href="/brain-games-for-seniors" className="text-brand underline underline-offset-2 hover:text-brand-dark">
                ten screen-free brain games
              </Link>
              .
            </p>
            <div className="space-y-4">
              {QA.map((item) => (
                <div key={item.q} className="bg-white rounded-3xl p-7 border border-gray-200 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{item.q}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6" style={{ backgroundColor: '#3D6B35' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Today&rsquo;s five are waiting.
            </h2>
            <p className="text-xl text-green-100 mb-9 leading-relaxed">
              Stridemind is free to download on the App Store and Google Play, and Striddle is free
              every day.
            </p>
            <StoreButtons buttonClassName="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg" />
          </div>
        </section>
      </div>
    </>
  );
}
