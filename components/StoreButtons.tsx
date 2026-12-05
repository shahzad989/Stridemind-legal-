// The App Store and Google Play buttons as one matched pair. Every page CTA
// renders this instead of its own anchor, so a page can never again offer one
// phone and forget the other (Android went live 2026-12-05).
//
// WHY both buttons everywhere, in a fixed order, instead of guessing the
// visitor's phone: these sections are server-rendered, and a guess made after
// hydration would swap the buttons under the reader's finger. A family member
// on a laptop is also often choosing for someone else's phone. The two places
// that DO pick one store by device are the nav and the mobile sticky bar
// (lib/useDevicePlatform.ts), where there is room for only one button.
//
// Each page keeps its own button look through buttonClassName; this component
// only owns the marks, the wording and the links.
import { AppleIcon, GooglePlayIcon } from '@/components/StoreIcons';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';

type Props = {
  buttonClassName: string;
  // 'inline': "Download on the App Store" on one line.
  // 'stacked': the small "Download on the" line above a large store name,
  // the shape of the official badges, used by the big hero and CTA buttons.
  variant?: 'inline' | 'stacked';
  iconClassName?: string;
  smallClassName?: string;
  bigClassName?: string;
  className?: string;
};

export default function StoreButtons({
  buttonClassName,
  variant = 'inline',
  iconClassName,
  smallClassName = 'block text-xs leading-none mb-1 opacity-80',
  bigClassName = 'block text-xl font-bold leading-none',
  className = 'flex flex-col sm:flex-row items-center justify-center gap-4',
}: Props) {
  const stores = [
    { href: APP_STORE_URL, Icon: AppleIcon, small: 'Download on the', big: 'App Store' },
    { href: PLAY_STORE_URL, Icon: GooglePlayIcon, small: 'Get it on', big: 'Google Play' },
  ];
  return (
    <div className={className}>
      {stores.map(({ href, Icon, small, big }) => (
        <a key={big} href={href} target="_blank" rel="noopener noreferrer" className={buttonClassName}>
          <Icon className={iconClassName} />
          {variant === 'stacked' ? (
            <span className="text-left">
              <span className={smallClassName}>{small}</span>
              <span className={bigClassName}>{big}</span>
            </span>
          ) : (
            <span>
              {small} {big}
            </span>
          )}
        </a>
      ))}
    </div>
  );
}
