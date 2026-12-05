'use client';

import { useEffect, useState } from 'react';

// Which store a single download button should point at. Only the nav and the
// mobile sticky bar use this, because they hold one button; every other CTA
// shows both stores (components/StoreButtons.tsx).
//
// 'unknown' until after hydration, and for desktops and tablets we cannot
// place: the server has no user agent to read, so the first paint must not
// commit to either store. Callers show a neutral or two-store version for it.
// iPadOS reports itself as a Mac, so an iPad lands on 'unknown' too, which is
// right: the app has no iPad build.
export type DevicePlatform = 'ios' | 'android' | 'unknown';

export function useDevicePlatform(): DevicePlatform {
  const [platform, setPlatform] = useState<DevicePlatform>('unknown');
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) setPlatform('android');
    else if (/iphone|ipod/i.test(ua)) setPlatform('ios');
  }, []);
  return platform;
}
