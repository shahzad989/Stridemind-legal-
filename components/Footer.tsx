import Link from 'next/link';
import Image from 'next/image';

const COLUMNS = [
  {
    title: 'Play',
    links: [
      { label: 'Today’s mystery', href: '/today' },
      { label: 'Make a mystery', href: '/make-a-mystery' },
      { label: 'Daily brain games', href: '/daily-brain-games' },
      { label: 'Brain games for seniors', href: '/brain-games-for-seniors' },
    ],
  },
  {
    title: 'Exercises',
    links: [
      { label: 'Brain exercises while walking', href: '/brain-exercises-while-walking' },
      { label: 'Balance exercises', href: '/balance-exercises-for-seniors' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'The science', href: '/science' },
      { label: 'Fall risk screening', href: '/fall-risk-screening' },
      { label: 'Brain training alternatives', href: '/brain-training-alternatives' },
      { label: 'For families', href: '/for-families' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Support', href: '/support' },
      { label: 'Privacy policy', href: '/privacy-policy' },
      { label: 'Terms of service', href: '/terms-of-service' },
      { label: 'Delete your account', href: '/delete-account' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sand text-gray-900 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:gap-16">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-3">
              <Image
                src="/app-icon.png"
                alt="Stridemind app icon"
                width={44}
                height={44}
                className="rounded-xl flex-shrink-0"
              />
              <div>
                <p className="font-display text-lg font-bold text-gray-900 tracking-tight leading-tight">Stridemind: Brain & Balance</p>
                <p className="text-gray-600 text-sm mt-0.5">Train Your Brain While Walking</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Walks that give your mind something to do, made for adults who want to age well. Built on clinical research linking dual-task training to better balance and lower fall risk.
            </p>
            <a href="mailto:appstridemind@gmail.com" className="mt-4 inline-block py-1.5 text-base font-medium text-brand underline underline-offset-4 hover:text-brand-dark">
              appstridemind@gmail.com
            </a>
          </div>

          {/* Links. The same groups as the header's menus (components/navMenu.ts)
              since 2026-12-30: one "Learn" list had grown to eleven links, with a
              game and a present to make in the middle of it. Only whole pages are
              listed, never sections of the homepage. Every page stays here because
              a link on every page is how crawlers find the ones nothing else links
              to (/science was near-orphaned until 2026-07). */}
          <nav aria-label="Footer" className="grid flex-1 grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:max-w-3xl lg:grid-cols-4">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <p className="mb-4 font-display text-base text-gray-900">{column.title}</p>
                <ul className="space-y-1">
                  {column.links.map(({ label, href }) => (
                    <li key={href}>
                      <Link href={href} className="inline-block py-1.5 text-base leading-snug text-gray-600 transition-colors hover:text-brand">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="border-t border-line mt-12 pt-8 flex flex-col items-center gap-6">
          {/* Google's "Add to Preferred Sources" widget. Inert until Google
              lists stridemind.app in its source preferences tool (see
              app/layout.tsx), but the button itself is harmless either way. */}
          <div {...{ 'google-add-preferred-source-btn': '', 'data-theme': 'light' }} />
          {/* The legal name is here on purpose (owner, 2026-12-23): Meta's
              business verification refused the domain until the legal business
              name appeared on the site. A sole proprietor's legal name is the
              owner's own, so it must match the EIN letter exactly. Don't remove
              it while the Meta business portfolio stays verified. */}
          <p className="text-gray-600 text-sm text-center">
            © {year} Stridemind: Brain & Balance, operated by Ibrahim Shahzad. All rights reserved. Not a medical device. For wellness purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
}
