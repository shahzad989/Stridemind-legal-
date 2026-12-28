import type { Metadata } from 'next';
import Link from 'next/link';
import Maker from '@/components/mystery/Maker';

// Where somebody writes three true things and gets a mystery to send (owner
// approved, 2026-12-28: number 10 of the proposals).

const PAGE_URL = 'https://stridemind.app/make-a-mystery';
const DESCRIPTION = 'Tell us three true things about a person, a pet or a thing somebody loves. Walt turns them into a guessing game with five spoken clues, and you send the link. It is free.';

export const metadata: Metadata = {
  title: 'Make a Mystery for Someone You Love | Stridemind',
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: 'Make a mystery for someone you love', description: DESCRIPTION, url: PAGE_URL, images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }] },
};

export default function MakePage() {
  return (
    <div className="bg-canvas px-4 pb-16 pt-20 sm:px-6 sm:pt-24">
      <div className="mx-auto max-w-xl">
        <h1 className="text-center font-display text-[28px] leading-tight sm:text-4xl">Put someone you love behind the curtain</h1>
        <p className="mx-auto mb-6 mt-3 max-w-lg text-center text-lg leading-relaxed text-gray-600">Tell Walt three true things about a person, a pet or a thing that somebody knows by heart. He turns them into five clues, says them in his own voice, and you send the link.</p>
        <Maker />
        <section className="mt-12 text-lg leading-relaxed text-gray-600">
          <h2 className="mb-2 font-display text-2xl text-gray-900">Good to know</h2>
          <p>You can make one mystery a month, and it is free. The link works for sixty days, and then the mystery is deleted. Only people who have the link can open it, so send it to the person it is for.</p>
          <p className="mt-3">AI writes the clues and gives Walt his voice, and you read every clue before he records them. Please leave out addresses, phone numbers and anything the person would not want read out loud. You can see how the game works by playing <Link href="/today" className="text-brand underline underline-offset-2 hover:text-brand-dark">today’s mystery</Link>, and what we keep in our <Link href="/privacy-policy" className="text-brand underline underline-offset-2 hover:text-brand-dark">privacy policy</Link>.</p>
        </section>
      </div>
    </div>
  );
}
