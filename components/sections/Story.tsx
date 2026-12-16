import { Cast, Biscuit } from '@/components/art/Cast';

// The app's story (lib/storyShelf.ts and lib/trip.ts in the app repo). Chapter
// titles, chapter 1 being the free one (chapter 2 went Premium on 2026-12-08), and "answer out loud" being optional are product
// truths. Walt's old job comes from docs/cast.md.
const CITIES = [
  { city: 'San Francisco', chapters: ['The Golden Gate Bridge', 'The Cable Car Hill', 'Fisherman’s Wharf', 'Lombard Street'], start: 1 },
  { city: 'Boston', chapters: ['Boston Common', 'Faneuil Hall', 'The Paul Revere House', 'Old Ironsides'], start: 5 },
];

export default function Story() {
  return (
    <section id="story" className="bg-brand-light py-24 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="eyebrow">The story</span>
          <h2 className="font-display text-4xl sm:text-5xl text-gray-900 leading-tight mb-6">Walt, June and Biscuit are waiting for you.</h2>
          <p className="text-xl text-gray-700 leading-relaxed mb-4">
            Walt used to teach history, June notices everything, and Biscuit is the dog. Every walk you take moves them along their trip, and June sends you postcards from along the way.
          </p>
          <p className="text-xl text-gray-700 leading-relaxed mb-8">
            Each chapter has questions to think about as you walk. You can answer out loud if you like, and the story carries on from what you said.
          </p>
          <svg viewBox="0 0 520 300" className="w-full h-auto rounded-3xl border border-line" role="img" aria-label="June, Walt and Biscuit standing together on a hill">
            <rect width={520} height={300} fill="#FCEFD2" />
            <path d="M0 230 C140 180 360 190 520 236 V300 H0 Z" fill="#6F9A5C" />
            <Cast kind="june" x={170} y={262} s={0.24} pose="stand" holding="book" />
            <Cast kind="walt" x={310} y={262} s={0.25} pose="stand" holding="cup" flip />
            <Biscuit x={420} y={264} s={0.28} stride={0} flip />
          </svg>
        </div>
        <div className="space-y-6">
          {CITIES.map(({ city, chapters, start }) => (
            <div key={city} className="card p-7">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{city}</h3>
              <ol className="space-y-3">
                {chapters.map((title, i) => (
                  <li key={title} className="flex items-center gap-4 text-lg text-gray-700">
                    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-honey-soft font-display font-bold text-honey-deep">{start + i}</span>
                    <span className="flex-1">{title}</span>
                    {start + i === 1 && <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-semibold text-brand-dark">Free</span>}
                  </li>
                ))}
              </ol>
            </div>
          ))}
          <p className="text-gray-600 text-lg">The first chapter opens after your first walk. You need a free account to play the story.</p>
        </div>
      </div>
    </section>
  );
}
