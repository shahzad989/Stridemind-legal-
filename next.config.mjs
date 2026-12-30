/** @type {import('next').NextConfig} */

// Security headers for every route. The site is fully static with no forms,
// no auth, and no third-party embeds, so the policy can be tight. The one
// integration that constrains it is Vercel Analytics + Speed Insights:
// in production both load same-origin under /_vercel/* and beacon to
// same-origin, but debug builds pull the script from va.vercel-scripts.com,
// so that host is allowed in script-src. If analytics ever stop reporting,
// this CSP is the first place to look.
//
// 'unsafe-inline' in script-src is required by the inline JSON-LD blocks and
// Next's own inline bootstrap; going nonce-based would force dynamic
// rendering of every page, which is a bad trade for a static marketing site.
// 'unsafe-inline' in style-src covers framer-motion's inline style writes.
//
// Google Analytics (2026-12-24): its script has been in app/layout.tsx
// since 2026-08-22, but this policy never allowed its hosts, so browsers block it
// and no visit is counted. These are the hosts Google lists for GA4 without ads
// features (developers.google.com/tag-platform/security/guides/csp).
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com",
      "font-src 'self'",
      "connect-src 'self' https://vitals.vercel-insights.com https://*.google-analytics.com https://*.google.com https://www.googletagmanager.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      'upgrade-insecure-requests',
    ].join('; '),
  },
  // Two years, as required for HSTS preload list eligibility.
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Redundant with frame-ancestors for modern browsers, kept for older ones.
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // The site never needs these sensors; denying them is free hardening.
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
];

// The day's mystery is played at /today (2026-12-28): its server and Walt's
// recordings are at Supabase, and people may talk to him, so that page alone gets
// those two hosts and the microphone. 'self' and not everyone: no other site can
// put the page in a frame and listen.
const SUPABASE = 'https://pswbifbvfglfhtfxjkbf.supabase.co';
const playHeaders = [
  {
    key: 'Content-Security-Policy',
    value: securityHeaders[0].value.replace("connect-src 'self'", `connect-src 'self' ${SUPABASE}`).replace("object-src 'none'", `media-src 'self' ${SUPABASE}; object-src 'none'`),
  },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(self), geolocation=(), interest-cohort=()' },
];

// The walk-along video on /brain-exercises-while-walking (2026-12-29) is played by
// YouTube, so that page alone may frame it. WHY youtube-nocookie.com: it is
// YouTube's privacy-enhanced player. WHY only one page: the rest of the site has
// no embeds, and its policy stays as tight as it was.
const videoHeaders = [
  {
    key: 'Content-Security-Policy',
    value: securityHeaders[0].value.replace("object-src 'none'", "frame-src https://www.youtube-nocookie.com; object-src 'none'"),
  },
];

const nextConfig = {
  // The evidence record page was removed (2026-10-17, owner decision: fixing the
  // claims is what matters, a public corrections log is not needed). It had been
  // indexed and listed in the sitemap, so a permanent redirect to /science keeps
  // old links and search results from landing on a 404.
  async redirects() {
    return [
      { source: '/evidence-record', destination: '/science', permanent: true },
      // The About page was removed (owner, 2026-12-30). Search engines and old
      // links still know the address, so it goes home instead of to a dead end.
      { source: '/about', destination: '/', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      // A later rule wins where both set the same header.
      { source: '/today', headers: playHeaders },
      // The presents people make: writing one talks to the same server.
      { source: '/for/:id', headers: [...playHeaders, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Referrer-Policy', value: 'no-referrer' }] },
      { source: '/make-a-mystery', headers: playHeaders },
      { source: '/brain-exercises-while-walking', headers: videoHeaders },
      {
        // An invite page's address is the key to that invite (app/with), so it
        // is never passed on as a referrer, kept by a cache, or indexed.
        source: '/with/:path*',
        headers: [
          { key: 'Referrer-Policy', value: 'no-referrer' },
          { key: 'Cache-Control', value: 'private, no-store' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ];
  },
};

export default nextConfig;
