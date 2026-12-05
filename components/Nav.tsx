'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { AppleIcon, GooglePlayIcon } from '@/components/StoreIcons';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';
import { useDevicePlatform } from '@/lib/useDevicePlatform';


// Section links are rooted at the homepage ('/#faq', not '#faq') because the
// nav renders on every page: a bare '#faq' on /blog pointed at an anchor that
// does not exist there, so those nav items silently did nothing anywhere but
// the homepage.
const NAV_LINKS = [
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'The Story', href: '/#story' },
  { label: 'The Science', href: '/science' },
  { label: 'For Families', href: '/for-families' },
  { label: 'Blog', href: '/blog' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const platform = useDevicePlatform();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-200 ${
        // Solid white when scrolled: the old bg-white/98 was not a real
        // Tailwind opacity step, compiled to nothing, and left the scrolled
        // header transparent with only the blur holding it together.
        scrolled ? 'bg-canvas shadow-sm' : 'bg-canvas/95 backdrop-blur-sm'
      } border-b border-line`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/app-icon.png"
            alt="Stridemind app icon"
            width={34}
            height={34}
            className="rounded-lg"
          />
          {/* The ": Brain & Balance" suffix only fits alongside six nav links
              on wide screens; below lg the wordmark alone keeps the bar from
              wrapping. */}
          <span className="font-display text-xl font-bold text-gray-900 tracking-tight leading-tight">
            Stridemind<span className="hidden lg:inline">: Brain &amp; Balance</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-brand transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA. The bar has room for one button, so it follows the
            visitor's phone (2026-12-05, Android live). On a computer, where we
            cannot tell, "Get the app" scrolls to the homepage section that
            shows both stores, rather than guessing one and losing the other
            half of the visitors. */}
        {platform === 'unknown' ? (
          <Link
            href="/#download"
            className="btn btn-sage hidden sm:inline-flex !gap-2 !px-5 !py-2 !rounded-2xl text-sm flex-shrink-0"
          >
            Get the app
          </Link>
        ) : (
          <a
            href={platform === 'android' ? PLAY_STORE_URL : APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sage hidden sm:inline-flex !gap-2 !px-5 !py-2 !rounded-2xl text-sm flex-shrink-0"
          >
            {platform === 'android' ? <GooglePlayIcon /> : <AppleIcon />}
            {platform === 'android' ? 'Google Play' : 'App Store'}
          </a>
        )}

        {/* Mobile hamburger. md:hidden, not sm:hidden: the desktop links only
            appear at md, so an sm breakpoint here left 640-767px wide screens
            with no navigation at all. */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-line bg-canvas px-6 py-4 space-y-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-1.5 text-base font-medium text-gray-700 hover:text-brand py-2"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {/* The open menu shows both stores: it is the one place on a phone
              where someone choosing for a parent can see both choices. */}
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sage !flex !py-3 text-base w-full mt-2"
            onClick={() => setOpen(false)}
          >
            <AppleIcon />
            Download on the App Store
          </a>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sage !flex !py-3 text-base w-full"
            onClick={() => setOpen(false)}
          >
            <GooglePlayIcon />
            Get it on Google Play
          </a>
        </div>
      )}
    </header>
  );
}
