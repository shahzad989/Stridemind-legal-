# Stridemind Website
Marketing site + legal pages for Stridemind, the audio-first cognitive training app for Active Agers 55+. Despite the repo name (`stridemind-legal`), this is the full public website at https://stridemind.app.

Deployed on **Vercel from `origin/main`** (Analytics + Speed Insights are wired in). Pushing to main is deploying. ALWAYS `git fetch` and check you are working on top of `origin/main` before editing; a stale local checkout here once caused a full session of edits against an outdated tree.

The companion mobile app lives in a separate repo (`stridemindcc` on this machine, React Native Expo). Website copy must stay truthful to what the app actually does. Do not invent features, claims, or pricing the app does not have.

**App name spelling on the site is "Stridemind"** (lowercase m, deliberate correction from 2026-04). The app repo still uses "StrideMind" internally; the website follows "Stridemind".

---

## Tech Stack

- Next.js 14 (App Router) + React 18 + TypeScript
- Tailwind CSS 3.4 (brand + cockpit colors in `tailwind.config.ts`)
- framer-motion (scroll/entrance animations throughout sections)
- lucide-react (icons; inline SVG where already used)
- @vercel/analytics + @vercel/speed-insights
- Fonts via CSS variables: `font-display` (serif headings) and `font-sans`
- No backend, no API routes — fully static content

## Key Commands

```
npm run dev     # dev server
npm run build   # production build (must pass before marking any task done)
npm run lint    # next lint
```

---

## File Structure

```
app/
  layout.tsx                → Root layout — fonts, Nav/Footer/StickyCTA, site metadata,
                              MobileApplication + FAQPage JSON-LD schemas
  page.tsx                  → Landing page — sections + WebPage/ScholarlyArticle/HowTo schemas
                              (the HowTo schema copy must match the app: strides, think-along)
  globals.css
  opengraph-image.tsx       → Generated OG image
  robots.ts / sitemap.ts
  science/page.tsx          → /science — evidence page (4 verified citations + EGM 2025 meta-analysis)
  science/ScienceContent.tsx
  blog/page.tsx             → /blog — post index (newest first) + Blog JSON-LD
  blog/[slug]/page.tsx      → post template — BlogPosting JSON-LD (Person author:
                              Ibrahim Shahzad), CTA, more-posts links
  blog/[slug]/opengraph-image.tsx → per-post OG image (brand green, serif title)
  feed.xml/route.ts         → RSS 2.0 feed built from the post registry (force-static)
  blog/posts/shared.tsx     → BlogPost type + shared article typography (P, H2, Finding, Sources…)
  blog/posts/index.ts       → post registry; add new posts here AND they appear in sitemap
  blog/posts/*.tsx          → one file per post (metadata + Content component, plain TSX, no MDX)
  privacy-policy/page.tsx   → Privacy policy (uses LegalLayout)
  terms-of-service/page.tsx → Terms of service (uses LegalLayout)

components/
  Nav.tsx                   → Fixed top nav: four menus, For families, and one store CTA picked by device
                              (lib/useDevicePlatform.ts; "Get the app" → /#download on computers). Below lg it
                              is one "Menu" button that opens everything at once, with both stores
  navMenu.ts                → What the menus hold. A NEW PAGE GOES HERE, in Footer.tsx and in app/sitemap.ts
  NavArt.tsx                → The menus' pictures, loaded only when somebody reaches for a menu
  StoreButtons.tsx          → App Store + Google Play pair used by EVERY download CTA
  StoreIcons.tsx            → AppleIcon + GooglePlayIcon, the only copies
  Footer.tsx                → Grouped like the header's menus; only whole pages, never homepage sections
  art/Cast.tsx              → Walt, June, Biscuit: a COPY of the app's Characters.tsx, headphones included. Change the
                              app's first, copy it, then `npm run check:cast` in ~/Desktop/stridemindcc
  art/Diagrams.tsx          → The two explaining diagrams, as page text that wraps on a phone (not pictures)
  StickyCTA.tsx             → Mobile-only sticky download bar after hero scroll
  LegalLayout.tsx           → Shared wrapper for legal pages + LegalSection export
  sections/                 → Landing sections, rendered in this order:
    Hero.tsx                →   hand-built mockup of the app's real Cockpit screen
    HowItWorks.tsx          →   step 3 is "think along", never "respond to prompts"
    WhatItSoundsLike.tsx    →   real lines and times from Hold the Story
    WhyDualTask.tsx         →   comparison table vs walking / brain games
    TheScience.tsx          →   28+ RCTs / EGM 2025 stats (citations verified 2026)
    WhoItsFor.tsx
    WaysToTrain.tsx
    OwnAudio.tsx
    MonthlyCheckin.tsx
    FAQ.tsx                 →   faq-data.ts holds the answers, prices included (no pricing section since 2026-12-15)
    CallToAction.tsx

public/
  llms.txt / ai.txt         → AI-crawler descriptions; keep claims in sync with the site
  app-icon.png
  app-screenshot.png        → currently unused (old empty-state screenshot; hero is hand-built now)

privacy-policy.html         → LEGACY root copies from the GitHub Pages era; until that
terms-of-service.html       → deployment is confirmed dead, mirror any legal change into them
```

---

## Brand Colors (in `tailwind.config.ts` — use Tailwind classes, not raw hex, in new code)

```
brand:         #166534   (primary green)
brand-dark:    #14532d   brand-light: #dcfce7   brand-muted: #f0fdf4
cockpit:       #07101E   (app Cockpit bg — phone mockup only)
cockpit-muted: #8FA8C8   (app Cockpit muted text)
sage:          #3D6B35   (app primary green — mockup controls)
```

---

## Voice & Copy Rules

**Before writing or editing ANY user-facing copy, read `design/voice.md` and follow it.** It is duplicated from the app repo so the website and the app speak with one voice; if either copy changes, update both.

The short version (the file is canonical): calm, kind, explanatory narrator. Complete sentences, never fragments, even in headlines. No em dashes in narrative copy. No jargon, no hype, dignified beats cheery. Never placeholder text.

## Hard Rules

- `npm run build` must pass before any task is marked done.
- **Anything about price or what is free is truth-constrained** (see the comment at the top of `components/sections/faq-data.ts`):
  the monthly check-in, Progress, history, and weekly goal are FREE in the app; the ONLY
  trial is 7 days free on the yearly plan for new subscribers (since 2026-12-10), always
  stated with the price after it and that cancelling before it ends costs nothing; "personalized difficulty", "session analytics", and "offline mode" are
  not app features. Prices ($9.99/mo, $79.99/yr) must match `StrideMind.storekit` in the
  app repo, and the Google Play base plans carry the same prices; if either store's pricing
  changes, change them here in the same breath.
- The app's sessions are **"strides", never "protocols"** — in copy, FAQ, and JSON-LD schemas.
- The app is on **iPhone and Android phones** (no iPad build). Android went live on Google Play
  2026-12-05, only in the countries in `PLAY_COUNTRIES` (`lib/stores.ts`). Never say iPhone-only,
  and never claim iPad or other countries.
- Never add testimonials, reviews, ratings, or "most popular" style social proof until they
  come from real, verifiable users. Fabricated testimonial/social-proof components were
  deleted twice (2026-04 from the page, 2026-06 the files); do not recreate them.
- Science claims: the falls claim is "leading cause of unintentional injury among older
  adults" (or "leading cause of injury death in adults 65+" where already cited on
  /science). Trial counts are "28+ randomized controlled trials" per the EGM 2025
  meta-analysis. Do not strengthen any claim.
- Legal pages: any content change updates the `lastUpdated` prop AND the legacy root
  `.html` copies. The privacy policy must reflect the app's real data flows: Supabase
  account/usage data, cognitive check-in results, session motion (pedometer) data,
  RevenueCat subscription status. These are App Store compliance documents.
- Store links live ONLY in `lib/stores.ts` (`APP_STORE_URL`, `PLAY_STORE_URL`); import them,
  never retype a URL. Every download CTA offers BOTH stores via `components/StoreButtons.tsx`
  (in-text links: "the App Store and Google Play"). App Store must stay the numeric id form
  (`/app/id6761288997`; a vanity slug 404s); Play is the bare `?id=com.ibrzsh.stridemind` link.
  llms.txt and ai.txt are static text and carry both URLs by hand.
- Hero phone mockup mirrors the app's real Cockpit screen — keep it truthful if the
  Cockpit changes, and never swap in raw screenshots of empty accounts.
- Blog posts: every research claim must restate the verified citations recorded in
  /science (never from memory). The 2022 review's primary finding is balance
  improvement (23/30 studies, 76.6%); falls reduction is the downstream consequence.
  NEVER quote the 17.8% falls figure as an effect size — it is a vote count of 5/30
  studies. Posts end with a visible Sources list. New posts register in
  app/blog/posts/index.ts (that feeds the sitemap) and follow design/voice.md.
- When making a non-obvious decision, add a brief `//` comment explaining WHY.
