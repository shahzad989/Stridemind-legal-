import type { Metadata, Viewport } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';
import CampaignLinks from '@/components/CampaignLinks';
import MotionProvider from '@/components/MotionProvider';
import NotOnInvites from '@/components/NotOnInvites';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Script from 'next/script';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';

// GA4 measurement ID (property created 2026-08-22). Loaded via next/script
// instead of a raw <script> tag in <head> (Google's default snippet) because
// Next.js's Script component defers/optimizes third-party scripts and is
// already the pattern used here for Vercel Analytics/Speed Insights.
const GA_MEASUREMENT_ID = 'G-620ZLVL5P2';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
});

// Cream browser chrome on mobile, matching the page.
export const viewport: Viewport = {
  themeColor: '#FBF6EC',
};

export const metadata: Metadata = {
  // RETARGETED 2026-12-14 (owner: "still not recommended in ChatGPT, Gemini,
  // Claude"). The old title and description described the app as fall-risk
  // dual-task training, so search engines and AI assistants filed it there. The
  // app has led with Striddle since 2026-12-08, and "daily brain games" is a
  // rising search (DataForSEO, US: 390 a month in September, 1,900 in November,
  // low competition). The title says what the app is in the words people search.
  title: 'Stridemind: A Daily Brain Game You Play Out Loud',
  // Kept under 160 characters so search and answer engines show it untruncated.
  description:
    'Striddle is a free daily brain game you play by talking. Walt gives you five clues, and you ask him questions until you work out what he is, on a walk or from your chair.',
  metadataBase: new URL('https://stridemind.app'),
  // Child pages that set alternates.canonical replace this whole object
  // (Next merges metadata shallowly), so the blog pages redeclare the feed
  // alongside their canonicals.
  alternates: {
    types: { 'application/rss+xml': 'https://stridemind.app/feed.xml' },
  },
  // No explicit image URLs here: a hardcoded /og-image.png used to 404 (the
  // file never existed). app/opengraph-image.tsx generates the real og:image,
  // and X/Twitter falls back to og:image when twitter:image is absent.
  openGraph: {
    title: 'Stridemind: A Daily Brain Game You Play Out Loud',
    description:
      'One spoken mystery a day, the same for everyone. Ask Walt questions out loud, on a walk or from your chair. Free on iPhone and Android.',
    url: 'https://stridemind.app',
    siteName: 'Stridemind: Brain & Balance',
    type: 'website',
  },
  // Card type only, no title/description: child pages inherit the layout's
  // twitter object wholesale (Next merges metadata shallowly), and X prefers
  // twitter:title over og:title, so a hardcoded homepage title here used to
  // stamp itself onto every blog post and /science share. With only the card
  // type set, X falls back to each page's own og:title/description/image.
  twitter: {
    card: 'summary_large_image',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://stridemind.app/#website',
      url: 'https://stridemind.app',
      name: 'Stridemind: Brain & Balance',
      description:
        'Stridemind is a brain training app you listen to: Striddle, a free daily mystery you solve by talking, plus game walks, guided walks and sessions at home.',
      publisher: { '@id': 'https://stridemind.app/#organization' },
      // No SearchAction here on purpose: the site has no search, and schema
      // pointing at a nonexistent search endpoint is a structured-data error.
    },
    {
      '@type': 'Organization',
      '@id': 'https://stridemind.app/#organization',
      // The organization is "Stridemind" the maker; the ": Fall Prevention"
      // suffix is the App Store listing title and belongs on the app node only.
      name: 'Stridemind',
      url: 'https://stridemind.app',
      // The @id ties this to the author named on the posts and research pages.
      // It pointed at /about until that page was removed (owner, 2026-12-30).
      founder: {
        '@type': 'Person',
        '@id': 'https://stridemind.app/#founder',
        name: 'Ibrahim Shahzad',
      },
      logo: {
        '@type': 'ImageObject',
        url: 'https://stridemind.app/app-icon.png',
      },
      sameAs: [APP_STORE_URL, PLAY_STORE_URL],
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'appstridemind@gmail.com',
        contactType: 'customer support',
      },
    },
    {
      '@type': 'MobileApplication',
      '@id': 'https://stridemind.app/#app',
      name: 'Stridemind: Brain & Balance',
      // Both phones since the Google Play launch on 2026-12-05. Google reads a
      // comma-separated list here; installUrl takes one URL per value.
      operatingSystem: 'iOS, Android',
      applicationCategory: 'HealthApplication',
      author: { '@id': 'https://stridemind.app/#organization' },
      installUrl: [APP_STORE_URL, PLAY_STORE_URL],
      // The app's Wikidata entry (created 2026-12-15, owner's goal: be cited by
      // AI search). It sits on the app node, not the Organization, because the
      // Wikidata item describes the app; sameAs is how Google and AI crawlers
      // tie this site to that entry. Never shown to visitors.
      sameAs: ['https://www.wikidata.org/wiki/Q142608552'],
      description:
        'Stridemind is a brain training app you listen to instead of look at. Every day there is a new Striddle: one spoken mystery, the same for everyone, with five clues and questions you ask out loud, played on a walk or sitting down, and free. Five practice questions a day are free too, and a training path shows the level reached in each kind. Also free: the first story chapter, one game walk, two sessions at home and one walk with your own podcast or music. Premium opens past mysteries, unlimited practice and everything else. Thinking while walking is dual-task training, which a 2025 meta-analysis of 44 studies with 2,782 participants linked to better balance and mobility.',
      // The download itself is free (freemium with a premium subscription), so
      // a price-0 offer leads; the paid offers mirror StrideMind.storekit and
      // components/sections/faq-data.ts and must change in the same breath as App Store or Google Play pricing
      // (both stores carry the same prices).
      offers: [
        {
          '@type': 'Offer',
          name: 'Free download',
          price: '0',
          priceCurrency: 'USD',
        },
        {
          '@type': 'Offer',
          name: 'Premium Monthly',
          price: '9.99',
          priceCurrency: 'USD',
          billingIncrement: 'P1M',
        },
        {
          '@type': 'Offer',
          name: 'Premium Annual',
          price: '79.99',
          priceCurrency: 'USD',
          billingIncrement: 'P1Y',
        },
      ],
      // No aggregateRating on purpose: the site's hard rule bans social proof
      // that is not visible and verifiable on the page, and Google treats
      // schema ratings with no on-page evidence as structured-data spam. If
      // real store ratings are ever surfaced on the page itself, the
      // rating can return alongside that visible block.
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="qjXQUwFUkucJ9hPibIva1I1vghLWQouBRtNmFJepr2E" />
        {/* Meta business verification (owner, 2026-12-23): proves the business
            owns stridemind.app so the Creator Marketing Hub opens. Verifying
            by domain was the only route, since the phone step needs a bill in
            the owner's own name. Keep it: Meta re-checks the tag, and removing
            it can un-verify the domain. */}
        <meta name="facebook-domain-verification" content="i2qja67aoumwza0vwj8bgknx8br1eh" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${nunito.variable} font-sans bg-canvas text-gray-900 antialiased`}>
        {/* Keyboard users get a way past the fixed nav on every page; the
            link is invisible until focused. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:text-brand focus:font-semibold focus:px-4 focus:py-3 focus:rounded-xl focus:shadow-lg"
        >
          Skip to main content
        </a>
        <NotOnInvites>
          <Nav />
        </NotOnInvites>
        <MotionProvider>
          <main id="main-content">{children}</main>
        </MotionProvider>
        <NotOnInvites>
        <Footer />
        <StickyCTA />
        <CampaignLinks />
        <Analytics debug={process.env.NODE_ENV !== 'production'} />
        <SpeedInsights />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        {/* Google's "Preferred Sources" widget (2026-08 feature). As of
            2026-08-22 stridemind.app returns "No results" in
            google.com/preferences/source, so this button won't do anything
            for readers yet. Shipped anyway: it's inert until Google surfaces
            the domain there, which today's sitemap resubmission and indexing
            requests are aimed at, and there's no cost to having it ready. */}
        <Script
          async
          src="https://news.google.com/swg/js/v1/publisher.js"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        </NotOnInvites>
      </body>
    </html>
  );
}
