import { MetadataRoute } from 'next';
import { POSTS, sortedPosts } from './blog/posts';
import { THEMED_DAYS } from '@/lib/themedDays';

// Real content dates, maintained by hand. The old sitemap stamped new Date()
// on every static page at build time, so every deploy told crawlers every
// page had just changed; a signal that is always "today" carries no
// information and erodes trust in the sitemap. Bump the matching constant
// when a page's content meaningfully changes.
const HOME_UPDATED = '2026-12-14'; // title, description and app description lead with Striddle
const SCIENCE_UPDATED = '2026-12-14'; // app section rewritten for Striddle, training path, own audio, home sessions, check-in
const LEGAL_UPDATED = '2026-11-01'; // privacy policy: Google Play, PostHog, Sentry, account deletion
const PRIVACY_UPDATED = '2026-12-04'; // spoken answers, ElevenLabs, story replies
const DELETE_ACCOUNT_UPDATED = '2026-11-01'; // page launched for the Google Play listing
const FAMILIES_UPDATED = '2026-12-05'; // on iPhone and Android
const ABOUT_UPDATED = '2026-12-04'; // the app today
const SUPPORT_UPDATED = '2026-12-05'; // Android steps for cancel, refunds, permissions
const SCREENING_UPDATED = '2026-12-03'; // title and heading retargeted to the named tests
const ALTERNATIVES_UPDATED = '2026-12-15'; // Q&A rebuilt around the questions Search Console shows it for; Cazzolli 2026 added
const BALANCE_UPDATED = '2026-12-03'; // page launched
const BRAIN_GAMES_UPDATED = '2026-12-14'; // Where Stridemind fits: Striddle, link to daily brain games
const DAILY_GAMES_UPDATED = '2026-12-15'; // page launched
const THEMED_DAYS_UPDATED = '2026-12-15'; // one page per themed Striddle day, generated from the app's themed files

function utc(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

export default function sitemap(): MetadataRoute.Sitemap {
  // The blog index legitimately changes whenever its newest post does.
  const newestPost = sortedPosts()[0];

  return [
    {
      url: 'https://stridemind.app',
      lastModified: utc(HOME_UPDATED),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://stridemind.app/science',
      lastModified: utc(SCIENCE_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://stridemind.app/for-families',
      lastModified: utc(FAMILIES_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // Both of these answer a whole question cluster on one page rather than
    // being split into thin per-question pages, which is the shape that
    // actually gets retrieved.
    {
      url: 'https://stridemind.app/fall-risk-screening',
      lastModified: utc(SCREENING_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://stridemind.app/brain-training-alternatives',
      lastModified: utc(ALTERNATIVES_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://stridemind.app/balance-exercises-for-seniors',
      lastModified: utc(BALANCE_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://stridemind.app/brain-games-for-seniors',
      lastModified: utc(BRAIN_GAMES_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://stridemind.app/daily-brain-games',
      lastModified: utc(DAILY_GAMES_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...THEMED_DAYS.map((d) => ({
      url: `https://stridemind.app/daily-brain-games/${d.slug}`,
      lastModified: utc(THEMED_DAYS_UPDATED),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    })),
    {
      url: 'https://stridemind.app/about',
      lastModified: utc(ABOUT_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: 'https://stridemind.app/support',
      lastModified: utc(SUPPORT_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: 'https://stridemind.app/blog',
      lastModified: utc(newestPost.dateModified),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    // Post lastModified comes from the post's own dateModified so the
    // sitemap only signals a change when an article actually changes.
    ...POSTS.map((post) => ({
      url: `https://stridemind.app/blog/${post.slug}`,
      lastModified: utc(post.dateModified),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    {
      url: 'https://stridemind.app/privacy-policy',
      lastModified: utc(PRIVACY_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://stridemind.app/delete-account',
      lastModified: utc(DELETE_ACCOUNT_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: 'https://stridemind.app/terms-of-service',
      lastModified: utc(LEGAL_UPDATED),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
