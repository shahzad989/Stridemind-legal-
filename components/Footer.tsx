import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sand text-gray-900 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row justify-between gap-10">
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
                <p className="text-gray-600 text-xs mt-0.5">Train Your Brain While Walking</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Walks that give your mind something to do, made for adults who want to age well. Built on clinical research linking dual-task training to better balance and lower fall risk.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col sm:flex-row gap-10">
            {/* /science was near-orphaned (one in-page link, absent from the
                sitemap until 2026-07); a persistent footer link gives crawlers
                a path to it from every page. */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-600 mb-4">
                Learn
              </p>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/science"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    The Science
                  </Link>
                </li>
                <li>
                  <Link
                    href="/for-families"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    For Families
                  </Link>
                </li>
                <li>
                  <Link
                    href="/fall-risk-screening"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Fall Risk Screening
                  </Link>
                </li>
                <li>
                  <Link
                    href="/brain-training-alternatives"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Brain Training Alternatives
                  </Link>
                </li>
                <li>
                  <Link
                    href="/balance-exercises-for-seniors"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Balance Exercises
                  </Link>
                </li>
                <li>
                  <Link
                    href="/today"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Play Today&rsquo;s Mystery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/make-a-mystery"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Make a Mystery for Someone
                  </Link>
                </li>
                <li>
                  <Link
                    href="/daily-brain-games"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Daily Brain Games
                  </Link>
                </li>
                <li>
                  <Link
                    href="/brain-exercises-while-walking"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Brain Exercises While Walking
                  </Link>
                </li>
                <li>
                  <Link
                    href="/brain-games-for-seniors"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Brain Games for Seniors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    About
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-600 mb-4">
                Legal
              </p>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-of-service"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/delete-account"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Delete Your Account
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-600 mb-4">
                Contact
              </p>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/support"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    Support
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:appstridemind@gmail.com"
                    className="text-gray-600 hover:text-brand transition-colors text-base"
                  >
                    appstridemind@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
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
