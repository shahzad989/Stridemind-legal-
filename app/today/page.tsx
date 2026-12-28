import type { Metadata } from 'next';
import Link from 'next/link';
import Game from '@/components/mystery/Game';

// The address on every shared mystery picture, and the one place the day's
// mystery can be played without the app (owner approved, 2026-12-28: "do all of
// them", from the proposals page).
//
// WHY it gives the whole game away: a store page asks for an install before the
// fun starts, and most people who are sent a link never get past that. Here the
// game asks for the app when it is over.
// WHY the mystery is not in the page itself: it is a different one for every day
// and place on earth, and a search engine that kept today's words would give
// tomorrow's reader the wrong ones, and the answer with them.

const PAGE_URL = 'https://stridemind.app/today';
const TITLE = 'Play Today’s Mystery: Striddle by Stridemind';
const DESCRIPTION = 'Walt is hiding behind the curtain and pretending to be something. He gives you five clues, you ask him questions, and there is a new free mystery every day.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: 'Can you work out what Walt is today?', description: DESCRIPTION, url: PAGE_URL, images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }] },
};

export default function TodayPage() {
  return (
    <div className="bg-canvas px-4 pb-16 pt-20 sm:px-6 sm:pt-24">
      <h1 className="mb-4 text-center font-display text-[28px] leading-tight sm:text-4xl">Today’s mystery</h1>
      <Game />
      <section className="mx-auto mt-12 max-w-xl text-lg leading-relaxed text-gray-600">
        <h2 className="mb-2 font-display text-2xl text-gray-900">How Striddle works</h2>
        <p>Every day Walt hides behind the curtain and pretends to be something. Everyone gets the same mystery, so you can compare notes with your family and friends. The first clue is hard and the last one gives a lot away, and the fewer you need, the better you did.</p>
        <p className="mt-3">After each clue you have one turn. You can guess, ask a question such as “Are you bigger than a car?”, or go on to the next clue. You can read more on our page about <Link href="/daily-brain-games" className="text-brand underline underline-offset-2 hover:text-brand-dark">daily brain games</Link>.</p>
      </section>
    </div>
  );
}
