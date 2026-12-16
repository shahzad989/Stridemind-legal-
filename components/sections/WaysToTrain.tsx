import Link from 'next/link';
import { Footprints, Armchair, Headphones, BookOpen, CalendarDays } from 'lucide-react';

// What the app offers today, each line checked against the app on 2026-12-08
// (walks lead and Striddle is second since 2026-12-15, when the owner found the
// site too much about Striddle):
// walk groups (lib/walkGroups.ts), home sessions (lib/homeSessions.ts), own
// audio, and the story (lib/storyShelf.ts). A server component, so the text is
// there for search engines and screen readers with nothing hidden.
const WAYS = [
  { Icon: Footprints, tint: 'bg-brand-light text-brand-dark', title: 'Game walks and guided walks', body: 'Walks built around a game with Walt, and guided walks that each work on memory, focus or quick thinking.' },
  { Icon: CalendarDays, tint: 'bg-honey-soft text-honey-deep', title: 'Striddle, every day', body: 'Five new questions a day, the same for everyone, from easy to properly hard. Answer out loud, and watch each skill climb on your training path.' },
  { Icon: BookOpen, tint: 'bg-brand-light text-brand-dark', title: 'The story', body: 'Walt and June take a trip, and your walks carry them along. A new chapter opens as you go.' },
  { Icon: Headphones, tint: 'bg-teal-soft text-teal-deep', title: 'Your own audio', body: 'Keep your podcast, audiobook or music, and a short thinking task joins in every few minutes.' },
  { Icon: Armchair, tint: 'bg-sand text-gray-800', title: 'At home', body: 'Sessions to do sitting down, or standing with a table or desk to hold, and Striddle from your chair, for days when you stay in.' },
];

export default function WaysToTrain() {
  return (
    <section id="ways" className="bg-canvas py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow">What you can do</span>
          <h2 className="font-display text-4xl sm:text-5xl text-gray-900 leading-tight">There is more than one way to take a walk.</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {WAYS.map(({ Icon, tint, title, body }) => (
            <div key={title} className="card p-8 flex gap-5">
              <span className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-3xl ${tint}`}>
                <Icon size={28} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-lg text-gray-600 leading-relaxed">{body}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-lg text-gray-600">
          Curious why walking and thinking go together? <Link href="/science" className="text-brand font-semibold underline underline-offset-4">Read the research.</Link>
        </p>
      </div>
    </section>
  );
}
