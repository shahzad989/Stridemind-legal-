import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Game from '@/components/mystery/Game';

// A mystery one person made for another (owner approved, 2026-12-28). The link is
// the only key to it, so search engines are told to stay away and nothing on the
// page or in the link's preview says whose it is.

export const metadata: Metadata = {
  title: 'Somebody Made You a Mystery',
  description: 'Walt is hiding behind the curtain, pretending to be somebody or something you know. He has five clues for you.',
  robots: { index: false, follow: false },
  openGraph: { title: 'Somebody made you a mystery', description: 'Walt is hiding behind the curtain, pretending to be somebody or something you know. Can you work it out?', images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }] },
};

export default async function GiftPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z2-9]{16}$/.test(id)) notFound();
  return (
    <div className="bg-canvas px-4 pb-16 pt-20 sm:px-6 sm:pt-24">
      <h1 className="mb-4 text-center font-display text-[28px] leading-tight sm:text-4xl">A mystery made for you</h1>
      <Game gift={id} />
    </div>
  );
}
