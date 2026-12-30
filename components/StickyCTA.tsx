'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AppleIcon, GooglePlayIcon } from '@/components/StoreIcons';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';
import { useDevicePlatform } from '@/lib/useDevicePlatform';


export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const platform = useDevicePlatform();
  // WHY not beside the mystery: the bar would lie over the line people type in,
  // and that page offers the app itself when the game is over.
  const playing = /^\/(today|make-a-mystery|for\/.+)$/.test(usePathname() ?? '');

  useEffect(() => {
    const onScroll = () => {
      // Show after user scrolls past the hero (~80vh)
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (playing) return null;
  return (
    <aside
      aria-label="Get the app"
      // invisible as well as moved away, or a keyboard and a screen reader still
      // reach two buttons that nobody can see.
      className={`sm:hidden fixed bottom-0 left-0 right-0 z-50 transition-[transform,visibility] duration-300 ${
        visible ? 'visible translate-y-0' : 'invisible translate-y-full'
      }`}
    >
      <div className="bg-canvas border-t border-line px-4 py-3 shadow-[0_-4px_24px_rgba(0,0,0,0.10)]">
        {/* One full-width button for the visitor's own phone; two half-width
            ones when we cannot tell (a narrow desktop window). The bar is
            hidden until the reader scrolls past the hero, by which time the
            platform check has run, so the swap is never seen. */}
        {platform === 'unknown' ? (
          <div className="grid grid-cols-2 gap-2">
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sage !flex !gap-2 !px-3 !py-3 text-sm">
              <AppleIcon />
              App Store
            </a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sage !flex !gap-2 !px-3 !py-3 text-sm">
              <GooglePlayIcon />
              Google Play
            </a>
          </div>
        ) : (
          <a
            href={platform === 'android' ? PLAY_STORE_URL : APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sage !flex w-full !py-3 text-base"
          >
            {platform === 'android' ? <GooglePlayIcon /> : <AppleIcon />}
            <span>
              <span className="text-xs text-green-200 block leading-none mb-0.5">
                {platform === 'android' ? 'Get it on' : 'Download on the'}
              </span>
              <span className="text-base font-bold leading-none">
                {platform === 'android' ? 'Google Play' : 'App Store'}
              </span>
            </span>
          </a>
        )}
        <p className="text-center text-sm text-gray-600 mt-2">Free to download, with a free game every day.</p>
      </div>
    </aside>
  );
}
