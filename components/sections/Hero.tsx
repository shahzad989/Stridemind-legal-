// Server component on purpose: the hero owns the LCP element, and the old
// framer-motion version server-rendered everything at opacity 0, hiding the
// headline until the JS bundle hydrated. The entrance animation now lives in
// globals.css (.animate-fade-up), which paints and animates before any JS.
// 2026-12-04: the picture is now Walt, June and Biscuit out walking, the app's
// own people, instead of a mockup of the older dark walk screen.
import HeroScene from '@/components/art/HeroScene';

const AppleIcon = () => (
  <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

function FadeUp({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <div className="animate-fade-up" style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex items-center overflow-hidden bg-canvas pt-16">

      <div className="relative max-w-6xl mx-auto px-6 py-14 lg:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <FadeUp delay={0}>
              {/* "44 studies" is verbatim from the verified Khan et al. 2025
                  EGM meta-analysis (44 studies, 2,782 participants) cited on
                  /science; earlier "30+" and "28+" badge counts were wrong. */}
              <div className="inline-flex items-center gap-2 bg-brand-light text-brand-dark px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>Backed by a 44-study meta-analysis</span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              {/* A complete sentence, per design/voice.md; the line break keeps
                  hero scale without resorting to fragment copy. */}
              <h1 className="font-display text-5xl sm:text-6xl text-gray-900 leading-[1.1] tracking-tight mb-6">
                Train your body and your mind<br />
                <span className="text-brand">on the same walk.</span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.2}>
              {/* hero-description is a marker class referenced by the speakable
                  schema selector in app/page.tsx; keep them in sync. */}
              <p className="hero-description text-xl text-gray-600 leading-relaxed mb-10 max-w-xl">
                Put in your earbuds and walk, and Stridemind gives your mind something good to do,
                with Walt and June for company. A short monthly check-in shows your progress. Built on peer-reviewed
                dual-task research and made for adults who want to age well.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <a
                href="https://apps.apple.com/app/id6761288997"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sage !gap-4 !px-8"
              >
                <AppleIcon />
                <span>
                  <span className="block text-xs text-green-200 leading-none mb-1">Download on the</span>
                  <span className="block text-xl font-bold leading-none">App Store</span>
                </span>
              </a>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-base text-gray-500">
                {['The first strides are free', 'No equipment beyond earbuds', 'Made for iPhone'].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="#3D6B35" strokeWidth={3} viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>

          <div className="animate-fade-in-right w-full max-w-lg mx-auto lg:max-w-none" style={{ animationDelay: '0.3s' }}>
            <HeroScene />
          </div>
        </div>
      </div>
    </section>
  );
}
