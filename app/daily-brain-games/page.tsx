import type { Metadata } from 'next';
import Link from 'next/link';
import { EGM_2025 } from '@/lib/citations';
import PageHero from '@/components/PageHero';
import { StriddleScene } from '@/components/art/Scenes';
import StoreButtons from '@/components/StoreButtons';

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
// TRY ONE NOW: a whole mystery, so the page lets a reader play before
// downloading (since the day Striddle became one mystery a day, owner approved
// 2026-12-27; until then it was a breakfast set of five questions). It is a
// mystery made for this page and is never one of the app's days, so nobody's
// morning is given away. Plain <details> elements: no JavaScript, and the words
// stay in the HTML for search engines and screen readers.
//
// CLAIM DISCIPLINE: practice makes you better at the questions; nothing here
// says Striddle makes anyone sharper or prevents decline. The one research line
// is about thinking while walking (dual-task training), never about the game
// played sitting down.

const PAGE_URL = 'https://stridemind.app/daily-brain-games';
const TITLE = 'Daily Brain Games: Striddle, a Free Mystery You Play Out Loud';
const DESCRIPTION =
  'Striddle is a free daily brain game for adults: one spoken mystery a day, the same for everyone. Ask questions out loud, on a walk or from your chair. Try a whole one now.';

export const metadata: Metadata = {
  // Brand dropped from the end (draft, 2026-12-24): with it the title was 79
  // characters, so Google cut it mid-sentence. The words before it are unchanged:
  // this page has the best click rate on the site (2.7%).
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

// Hardest first, as in the app.
const CLUES = [
  'People like me, but nobody has ever hugged me twice.',
  'You can forget all about me for a month, and I won\'t mind a bit.',
  'I carry all my own water, and I have never once been to the gym.',
  'I\'ve been in more cowboy movies than any cowboy.',
  'I\'m green from head to toe, and you\'d be sorry if you sat on me.',
];

const HOW = [
  {
    title: 'One mystery, new every day',
    body: 'Every day Walt hides behind the curtain and pretends to be something, and everyone gets the same mystery. He gives you five clues, from hard to easy. The fewer you need, the better you did.',
  },
  {
    title: 'You ask, and he answers',
    body: 'After each clue it is your turn. Make a guess, ask a question like "Are you bigger than a car?", or say "next" for another clue. Walt answers what you really said. His replies are made by AI, and he only gives them if you agree to it first.',
  },
  {
    title: 'You hear it, you never have to read it',
    body: 'Everything is spoken, so your phone can stay in your pocket. If you like to see the words as well, one button writes out the whole conversation.',
  },
  {
    title: 'On a walk or from your chair',
    body: 'Play it with your phone in your pocket on a walk, or sitting down at home. Played on a walk, it is thinking and moving at the same time.',
  },
  {
    title: 'Practice questions for every kind of thinking',
    body: 'When the mystery is over, there are five practice questions a day, picked at your level: riddles, money, opposites, pairs and more. A training path shows the level you have reached in each kind, and a level, once reached, is never taken away.',
  },
];

const QA = [
  {
    q: 'Is Striddle free?',
    a: 'Yes. Striddle is free every day, on iPhone and Android, with no account needed to start. Five practice questions a day are free too. Premium adds every past mystery, as much practice as you like, and the rest of the app.',
  },
  {
    q: 'Is it like Wordle?',
    a: 'In one way: everyone gets the same puzzle each day, so you can compare notes with family and friends. The difference is that you play Striddle by talking. You ask Walt questions and he answers, and you never need to look at a screen.',
  },
  {
    q: 'Do I have to talk out loud?',
    a: 'No. You can play the whole game in your head. Walt then leaves you time to think after each clue, and the microphone stays off. Talking to him is optional and stays off until you choose it.',
  },
  {
    q: 'How hard are the mysteries?',
    a: 'The first clue is hard, and the last one gives a lot away. The answers are things and characters most people have known for years, and your questions help you narrow it down.',
  },
  {
    q: 'What are some free brain games for adults without an app?',
    a: 'You can play today\'s Striddle in your browser at stridemind.app/today, with no app and no account. Plenty of other good ones need nothing at all: counting back in sevens, naming an item for each letter of the alphabet, or holding a shopping list in your head. Our page of ten screen-free brain games explains how to play each one.',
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
            everyone. Striddle is ours: one mystery a day, and it is free. Walt gives you five clues,
            and you ask him questions out loud until you work out what he is. Play it on a walk with
            your phone in your pocket, or from your chair.
          </p>
          <Link href="/today" className="btn btn-sage mt-6 text-lg">Play today&rsquo;s mystery</Link>
        </PageHero>

        {/* Try one now */}
        <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              Try a whole mystery. What is Walt?
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              This is an old one, so nothing about today is given away. Open the clues one at a time,
              and see how few you need.
            </p>
            <div className="space-y-4">
              {[...CLUES.map((text, i) => ({ label: `Clue ${i + 1}`, text })), { label: 'The answer', text: 'Walt was a cactus.' }].map((s) => (
                <details key={s.label} className="group rounded-3xl border border-brand-light bg-white shadow-sm">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-6 py-5 flex items-center justify-between gap-4">
                    <span className="text-lg font-bold text-gray-900">{s.label}</span>
                    <span className="flex-shrink-0 text-sm font-semibold text-brand group-open:hidden">Show</span>
                    <span className="flex-shrink-0 text-sm font-semibold text-brand hidden group-open:inline">Hide</span>
                  </summary>
                  <p className="px-6 pb-6 text-lg text-gray-800 leading-relaxed">{s.text}</p>
                </details>
              ))}
            </div>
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
              Today&rsquo;s mystery is waiting.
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
