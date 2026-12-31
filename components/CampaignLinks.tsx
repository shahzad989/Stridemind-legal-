'use client';

// Carries a visitor's campaign tag into the store they tap through to.
//
// WHY (2026-12-22, organic content log): the Facebook page and Instagram bio
// send people to this site, and until now nothing could say whether any of them
// installed. A visitor who arrives with ?utm_source=facebook (or any source)
// keeps that tag for the visit, and when they tap a store link:
// - App Store: the campaign-link form (pt = the team's provider id from App
//   Store Connect, ct = the source), so installs show under Analytics >
//   Campaigns. Apple shows a campaign only once 5 Apple Accounts have installed
//   from it, so small numbers stay hidden there.
// - Google Play: a referrer with utm_source and utm_medium, which Play Console's
//   acquisition reports group by.
// Visitors without a tag keep the bare links in lib/stores.ts, exactly as the
// owner shares them, so nothing changes for search or direct visits.
// WHY a click listener and not new hrefs: store links live in a dozen
// components and pages; rewriting at the moment of the tap covers every one of
// them, including ones added later.

import { useEffect } from 'react';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';

const PROVIDER_ID = '128713519';
const KEY = 'sm_campaign';
// Lowercase letters, digits, dash and underscore only: the tag goes into a URL
// and Apple caps a campaign name at 40 characters.
const clean = (s: string | null) => (s ?? '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);

export default function CampaignLinks() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const source = clean(q.get('utm_source'));
    if (source) {
      try {
        sessionStorage.setItem(KEY, JSON.stringify({ source, medium: clean(q.get('utm_medium')) || 'social' }));
      } catch {}
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      // WHY every store tap is counted, tagged visit or not (2026-12-30): before any money goes into ads we need to know
      // whether people who play on the website go on to a store at all. Apple hides a campaign until five people install.
      const store = /^https:\/\/apps\.apple\.com\//.test(href) ? 'app_store' : href.startsWith(PLAY_STORE_URL) ? 'google_play' : null;
      if (store) (window as unknown as { gtag?: (...x: unknown[]) => void }).gtag?.('event', 'store_tap', { store, page: window.location.pathname.startsWith('/for/') ? '/for' : window.location.pathname });
      let tag: { source: string; medium: string } | null = null;
      try {
        tag = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
      } catch {}
      if (!tag?.source) return;
      if (href.startsWith(APP_STORE_URL)) {
        a.setAttribute('href', `https://apps.apple.com/app/apple-store/id6761288997?pt=${PROVIDER_ID}&ct=${tag.source}&mt=8`);
      } else if (href.startsWith(PLAY_STORE_URL) && !href.includes('referrer=')) {
        const ref = encodeURIComponent(`utm_source=${tag.source}&utm_medium=${tag.medium}`);
        a.setAttribute('href', `${href}${href.includes('?') ? '&' : '?'}referrer=${ref}`);
      }
    };
    // Capture phase, so the href is set before the browser follows the link.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);
  return null;
}
