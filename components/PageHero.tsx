import type { ReactNode } from 'react';

// Shared hero for the content pages (2026-12-03): words on the left, the page's
// picture on the right, soft green light behind, the same entrance as the
// homepage hero. WHY one component: every content page had its own copy of a
// centred text-only hero, and the owner found them unengaging. Keeping it in one
// place means the next page gets a picture by default.
//
// The headline stays first in the markup so it is still the largest thing
// painted first (LCP) and screen readers reach it before the picture. On phones
// the picture sits under the intro, capped in width so the headline is never
// pushed off the first screen by art.
export default function PageHero({
  badge,
  title,
  art,
  children,
}: {
  badge: string;
  title: ReactNode;
  art: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 px-6 border-b border-gray-100">
      <div
        className="absolute -top-40 -right-40 w-[560px] h-[560px] rounded-full pointer-events-none"
        style={{ background: '#f0fdf4', filter: 'blur(70px)', opacity: 0.9 }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: '#fdf3dc', filter: 'blur(70px)', opacity: 0.7 }}
      />
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
        <div className="animate-fade-up">
          <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
            {badge}
          </span>
          <h1 className="font-display text-5xl sm:text-6xl text-gray-900 mb-6 leading-tight">{title}</h1>
          <div className="text-xl text-gray-600 leading-relaxed">{children}</div>
        </div>
        <div className="animate-fade-in-right w-full max-w-md mx-auto lg:max-w-none" style={{ animationDelay: '0.15s' }}>
          {art}
        </div>
      </div>
    </section>
  );
}
