import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import { StriddleScene } from '@/components/art/Scenes';
import StoreButtons from '@/components/StoreButtons';
import { THEMED_DAYS } from '@/lib/themedDays';

// WHY THESE PAGES EXIST (2026-12-15, owner: "do all 4")
// Search Console showed the site on page four and lower for "brain games ...
// free online" searches: people who want something to play right now were sent
// a page that describes games. Keyword data (DataForSEO, Google Ads, US) put
// "food trivia questions" at 1,900 a month, "daily puzzle games" at 4,400
// (12,100 in November) and "brain games for seniors free online" at 1,600, all
// low competition. Every themed Striddle day is already written, so each theme
// becomes one playable page: real questions with their answers, not a
// template with a keyword swapped in, which is what keeps these from reading
// as thin doorway pages.
//
// WORDING: "adults" and "with answers", never "seniors" (owner's no-age-label
// rule, see /daily-brain-games). "Play it with a group" is there for the
// activity leaders and families who search for questions to read aloud.
//
// DATA: lib/themedDays.ts is generated from the app repo's themed files by
// scripts/build-themed-days.py, so the web and the app ask the same questions.
// Plain <details>, as on /daily-brain-games: no JavaScript, and the answers stay
// in the HTML for search engines and screen readers.

type Props = { params: Promise<{ theme: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return THEMED_DAYS.map((d) => ({ theme: d.slug }));
}

function lower(label: string) {
  return label.charAt(0).toLowerCase() + label.slice(1);
}

function titleFor(label: string) {
  return `Brain Games About ${lower(label).replace(/\b\w/g, (c) => c.toUpperCase())}: Five Questions with Answers`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { theme } = await params;
  const day = THEMED_DAYS.find((d) => d.slug === theme);
  if (!day) return {};
  const url = `https://stridemind.app/daily-brain-games/${day.slug}`;
  const description = `A free brain game about ${lower(day.label)}: five questions from easy to properly hard, with the answers hidden until you open them. Play alone or read them aloud to a group.`;
  return {
    title: `${titleFor(day.label)} | Stridemind`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: titleFor(day.label),
      description,
      url,
      images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
    },
  };
}

export default async function ThemedDayPage({ params }: Props) {
  const { theme } = await params;
  const index = THEMED_DAYS.findIndex((d) => d.slug === theme);
  if (index < 0) notFound();
  const day = THEMED_DAYS[index];
  const prev = THEMED_DAYS[(index - 1 + THEMED_DAYS.length) % THEMED_DAYS.length];
  const next = THEMED_DAYS[(index + 1) % THEMED_DAYS.length];
  const url = `https://stridemind.app/daily-brain-games/${day.slug}`;
  const topic = lower(day.label);

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: titleFor(day.label),
    isPartOf: { '@id': 'https://stridemind.app/#website' },
    about: { '@id': 'https://stridemind.app/#app' },
  };
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
      { '@type': 'ListItem', position: 2, name: 'Daily Brain Games', item: 'https://stridemind.app/daily-brain-games' },
      { '@type': 'ListItem', position: 3, name: day.label },
    ],
  };

  return (
    <>
      {[webPageJsonLd, breadcrumbJsonLd].map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <div className="pt-24">
        <PageHero badge={`Striddle: ${day.label}`} title={`Five questions about ${topic}`} art={<StriddleScene />}>
          <p>
            A free brain game about {topic}: five questions that start easy and get properly hard,
            with the answers hidden until you open them. It is one day of Striddle, the daily game
            in the Stridemind app, where a voice reads the questions and you answer out loud on a
            walk or from your chair.
          </p>
        </PageHero>

        <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              The questions, with answers.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Read one, look away, and answer it in your head before you open the answer.
            </p>
            <div className="space-y-4">
              {day.questions.map((q, i) => (
                <details key={i} className="group rounded-3xl border border-brand-light bg-white shadow-sm">
                  <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-6 py-5 flex items-start justify-between gap-4">
                    <span className="text-lg text-gray-900 leading-relaxed">
                      <span className="block text-sm font-semibold text-brand uppercase tracking-wider mb-1">
                        {i + 1}. {q.kind}
                      </span>
                      {q.prompt}
                    </span>
                    <span className="flex-shrink-0 pt-6 text-sm font-semibold text-brand group-open:hidden">Show answer</span>
                    <span className="flex-shrink-0 pt-6 text-sm font-semibold text-brand hidden group-open:inline">Hide</span>
                  </summary>
                  <p className="px-6 pb-6 text-lg text-gray-800 leading-relaxed">{q.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">Play it with a group.</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Read each question aloud once, and give everyone time to think before anyone answers.
              Then open the answer together. The questions use everyday words only, so nobody is
              caught out by a fact they never learned; the hard ones are hard because they take
              thought.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Save the last question for a race: set a twenty-second timer and see who can name the
              most. In the app, Walt reads all five to you, and a new theme comes round every day.
            </p>
          </div>
        </section>

        <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-10">
              <Link href={`/daily-brain-games/${prev.slug}`} className="text-brand font-semibold underline underline-offset-2 hover:text-brand-dark">
                Previous: {prev.label}
              </Link>
              <Link href={`/daily-brain-games/${next.slug}`} className="text-brand font-semibold underline underline-offset-2 hover:text-brand-dark">
                Next: {next.label}
              </Link>
            </div>
            <h2 className="font-display text-3xl text-gray-900 mb-5 leading-tight">Every theme</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2">
              {THEMED_DAYS.map((d) => (
                <li key={d.slug}>
                  {d.slug === day.slug ? (
                    <span className="text-gray-900 font-semibold">{d.label}</span>
                  ) : (
                    <Link href={`/daily-brain-games/${d.slug}`} className="text-brand underline underline-offset-2 hover:text-brand-dark">
                      {d.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-lg text-gray-700 leading-relaxed mt-8">
              How Striddle works, and why playing it on a walk is worth trying, is on the{' '}
              <Link href="/daily-brain-games" className="text-brand underline underline-offset-2 hover:text-brand-dark">
                daily brain games
              </Link>{' '}
              page.
            </p>
          </div>
        </section>

        <section className="py-20 px-6" style={{ backgroundColor: '#3D6B35' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Hear a new five every day.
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
