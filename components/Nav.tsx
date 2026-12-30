'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { AppleIcon, GooglePlayIcon } from '@/components/StoreIcons';
import { MENU, type MenuGroup, type MenuId, type MenuLink } from '@/components/navMenu';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';
import { useDevicePlatform } from '@/lib/useDevicePlatform';

const NavArt = dynamic(() => import('@/components/NavArt'), { ssr: false });

// Section links are rooted at the homepage ('/#faq', not '#faq') because the
// nav renders on every page: a bare '#faq' on /blog pointed at an anchor that
// does not exist there, so those nav items silently did nothing anywhere but
// the homepage.
//
// WHY For families stays a plain link and not a menu row: it is for a different
// person than the rest of the site, somebody worried about a parent, and they
// should find it without opening anything.
const FAMILIES = { label: 'For families', href: '/for-families' };

// One colour per group, so the menus don't all read as the same beige sheet.
const TINT: Record<MenuId, { icon: string; lead: string }> = {
  play: { icon: 'bg-honey-soft text-honey-deep', lead: 'bg-honey-soft' },
  exercises: { icon: 'bg-brand-light text-brand-dark', lead: 'bg-brand-light' },
  learn: { icon: 'bg-teal-soft text-teal-deep', lead: 'bg-teal-soft' },
  app: { icon: 'bg-sand text-gray-800', lead: 'bg-sand' },
};

function Row({ link, tint, current, onPick, compact }: { link: MenuLink; tint: string; current: boolean; onPick: () => void; compact?: boolean }) {
  return (
    <Link
      href={link.href}
      onClick={onPick}
      aria-current={current ? 'page' : undefined}
      className={`group flex gap-3.5 rounded-2xl transition-colors hover:bg-sand ${compact ? 'items-center px-2 py-1.5' : 'items-start p-3'}`}
    >
      <span className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl ${tint}`}>
        <link.Icon size={22} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className={`block font-display text-[17px] leading-snug group-hover:text-brand ${current ? 'text-brand' : 'text-gray-900'}`}>{link.label}</span>
        {!compact && <span className="mt-0.5 block text-[15px] leading-snug text-gray-600">{link.body}</span>}
      </span>
    </Link>
  );
}

export default function Nav() {
  const [menu, setMenu] = useState<MenuId | null>(null); // the open menu on a wide screen
  const [sheet, setSheet] = useState(false); // the whole menu on a phone or tablet
  const [art, setArt] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const platform = useDevicePlatform();
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // A menu opened by a click stays until it is dismissed; one opened by passing
  // over it closes when the mouse leaves. Without this, the click most people
  // make on a menu that hovering has just opened would shut it in their face.
  const clicked = useRef(false);

  const close = () => {
    clearTimeout(timer.current);
    clicked.current = false;
    setMenu(null);
    setSheet(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!menu && !sheet) return;
    const shut = () => {
      clicked.current = false;
      setMenu(null);
      setSheet(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Back to the button that opened it, so a keyboard user isn't left on a
      // link that has just disappeared.
      document.getElementById(menu ? `nav-${menu}` : 'nav-sheet-button')?.focus();
      shut();
    };
    const onDown = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) shut();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [menu, sheet]);

  // The page behind must not scroll under the phone menu, and turning a tablet
  // or widening the window past the breakpoint has to let go of it again.
  useEffect(() => {
    if (!sheet) return;
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = 'hidden';
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setSheet(false);
    wide.addEventListener('change', onWide);
    return () => {
      root.style.overflow = before;
      wide.removeEventListener('change', onWide);
    };
  }, [sheet]);

  // Mouse only: a finger also sends pointerenter, right before its click.
  const hover = (e: PointerEvent, id: MenuId | null) => {
    if (e.pointerType !== 'mouse') return;
    setArt(true);
    clearTimeout(timer.current);
    if (clicked.current) return;
    // A short wait, so a mouse on its way to something else opens nothing.
    timer.current = setTimeout(() => setMenu(id), id && !menu ? 110 : 160);
  };

  const click = (id: MenuId) => {
    clearTimeout(timer.current);
    setArt(true);
    if (menu === id && clicked.current) return close();
    clicked.current = true;
    setMenu(id);
  };

  const onBlur = (e: FocusEvent) => {
    if (e.relatedTarget && !header.current?.contains(e.relatedTarget as Node)) close();
  };

  const here = (group: MenuGroup) => [group.lead, ...group.links].some((l) => l.href === path);
  const today = MENU[0].lead;

  return (
    <header
      ref={header}
      onBlur={onBlur}
      onPointerLeave={(e) => hover(e, null)}
      className={`fixed top-0 left-0 right-0 transition-shadow duration-200 ${
        // Above the sticky download bar (also z-50, later in the page) only
        // while the phone menu is open, which has its own store buttons.
        sheet ? 'z-[55]' : 'z-50'
      } ${
        // Solid white when scrolled: the old bg-white/98 was not a real
        // Tailwind opacity step, compiled to nothing, and left the scrolled
        // header transparent with only the blur holding it together.
        scrolled || menu || sheet ? 'bg-canvas shadow-sm' : 'bg-canvas/95 backdrop-blur-sm'
      } border-b border-line`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0" onClick={close}>
          <Image
            src="/app-icon.png"
            alt="Stridemind app icon"
            width={34}
            height={34}
            className="rounded-lg"
          />
          {/* The ": Brain & Balance" suffix only fits beside the menus on wide
              screens; below xl the wordmark alone keeps the bar from wrapping. */}
          <span className="font-display text-xl font-bold text-gray-900 tracking-tight leading-tight">
            Stridemind<span className="hidden xl:inline">: Brain &amp; Balance</span>
          </span>
        </Link>

        {/* The menus on a wide screen. lg, not md: four menus, a link and the
            button do not fit a 768px bar at a size that is easy to read. */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
          {MENU.map((group) => (
            <button
              key={group.id}
              id={`nav-${group.id}`}
              type="button"
              aria-expanded={menu === group.id}
              aria-controls={`nav-${group.id}-panel`}
              onClick={() => click(group.id)}
              onPointerEnter={(e) => hover(e, group.id)}
              className={`inline-flex h-11 items-center gap-1 rounded-xl px-3 font-display text-base transition-colors hover:text-brand ${
                menu === group.id ? 'bg-sand text-brand' : here(group) ? 'text-brand' : 'text-gray-800'
              }`}
            >
              {group.label}
              <ChevronDown size={17} strokeWidth={2.5} aria-hidden="true" className={`transition-transform duration-200 motion-reduce:transition-none ${menu === group.id ? 'rotate-180' : ''}`} />
            </button>
          ))}
          <Link
            href={FAMILIES.href}
            onClick={close}
            onPointerEnter={(e) => hover(e, null)}
            aria-current={path === FAMILIES.href ? 'page' : undefined}
            className={`inline-flex h-11 items-center rounded-xl px-3 font-display text-base transition-colors hover:text-brand ${path === FAMILIES.href ? 'text-brand' : 'text-gray-800'}`}
          >
            {FAMILIES.label}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {/* The bar has room for one download button, so it follows the
              visitor's phone (2026-12-05, Android live). On a computer, where we
              cannot tell, "Get the app" scrolls to the homepage section that
              shows both stores, rather than guessing one and losing the other
              half of the visitors. */}
          {platform === 'unknown' ? (
            <Link
              href="/#download"
              onClick={close}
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

          {/* The word is there because three lines on their own are easy to miss,
              and on a phone everything on the site is behind this button. */}
          <button
            id="nav-sheet-button"
            type="button"
            className="lg:hidden inline-flex h-11 items-center gap-2 rounded-xl bg-sand px-3.5 font-display text-base text-gray-900"
            onClick={() => {
              setArt(true);
              setSheet(!sheet);
            }}
            aria-expanded={sheet}
            aria-controls="nav-sheet"
          >
            {sheet ? <X size={20} strokeWidth={2.5} aria-hidden="true" /> : <Menu size={20} strokeWidth={2.5} aria-hidden="true" />}
            {sheet ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* The open menu on a wide screen. Every group is always in the page and
          only hidden, so search engines can follow the links to pages that used
          to be linked from the footer alone. */}
      <div hidden={!menu} className="absolute inset-x-0 top-full">
        <div className="hidden lg:block border-y border-line bg-canvas shadow-[0_24px_40px_-24px_rgba(122,90,46,0.45)]">
          {MENU.map((group) => (
            <div key={group.id} id={`nav-${group.id}-panel`} role="group" aria-labelledby={`nav-${group.id}`} hidden={menu !== group.id}>
              <div className="nav-panel mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-8 px-6 py-6">
                <Link
                  href={group.lead.href}
                  onClick={close}
                  aria-current={group.lead.href === path ? 'page' : undefined}
                  className={`group grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center gap-5 rounded-[2rem] p-4 ${TINT[group.id].lead}`}
                >
                  {/* The picture is described by the words beside it, so a screen
                      reader isn't read a paragraph about it inside a link. The
                      fixed shape keeps the menu from jumping when it arrives. */}
                  <span aria-hidden="true" className="flex aspect-[6/5] items-center overflow-hidden rounded-3xl bg-white/60 [&>*]:w-full [&_svg]:!rounded-none [&_svg]:!border-0">
                    {art && <NavArt id={group.id} />}
                  </span>
                  <span className="block py-2 pr-2">
                    <span className="block font-display text-2xl leading-tight text-gray-900">{group.lead.label}</span>
                    <span className="mt-2 block text-base leading-snug text-gray-700">{group.lead.body}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-display text-base text-brand">
                      {group.lead.cta}
                      <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                    </span>
                  </span>
                </Link>
                <ul className={`grid gap-1 ${group.links.length > 3 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Row link={link} tint={TINT[group.id].icon} current={link.href === path} onPick={close} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The menu on a phone or tablet: the same groups, all open at once,
          because folded groups would hide the pages all over again. */}
      <div id="nav-sheet" hidden={!sheet} className="absolute inset-x-0 top-full">
        <div className="nav-panel flex h-[calc(100dvh-4rem)] flex-col border-t border-line bg-canvas lg:hidden">
          <nav aria-label="Menu" className="flex-1 overflow-y-auto overscroll-contain px-5 pb-6 pt-4">
            <Link href={today.href} onClick={close} className="flex items-center gap-4 rounded-3xl bg-honey-soft p-3">
              <span aria-hidden="true" className="flex aspect-[6/5] w-32 flex-shrink-0 items-center overflow-hidden rounded-2xl bg-white/60 [&>*]:w-full [&_svg]:!rounded-none [&_svg]:!border-0">
                {art && <NavArt id="play" />}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-xl leading-tight text-gray-900">{today.label}</span>
                <span className="mt-1.5 inline-flex items-center gap-1.5 font-display text-base text-brand">
                  It is free
                  <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
                </span>
              </span>
            </Link>
            <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {MENU.map((group) => (
                <section key={group.id} aria-label={group.label}>
                  <p className="mb-1 px-2 font-display text-sm text-gray-600">{group.label}</p>
                  <ul>
                    {/* The mystery has its own card above. */}
                    {(group.id === 'play' ? group.links : [group.lead, ...group.links]).map((link) => (
                      <li key={link.href}>
                        <Row compact link={link} tint={TINT[group.id].icon} current={link.href === path} onPick={close} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <Link href={FAMILIES.href} onClick={close} className="mt-5 flex items-center justify-between rounded-2xl bg-brand-light px-5 py-4 font-display text-[17px] text-brand-dark">
              Help a parent lower their fall risk
              <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </nav>
          {/* The open menu shows both stores: it is the one place on a phone
              where someone choosing for a parent can see both choices. */}
          <div className="grid grid-cols-2 gap-2 border-t border-line px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sage !gap-2 !px-2 !py-3 whitespace-nowrap text-[15px]" onClick={close}>
              <AppleIcon />
              App Store
            </a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sage !gap-2 !px-2 !py-3 whitespace-nowrap text-[15px]" onClick={close}>
              <GooglePlayIcon />
              Google Play
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
