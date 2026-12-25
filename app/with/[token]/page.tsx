import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { AppleIcon, GooglePlayIcon } from '@/components/StoreIcons';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';
import { readInvite, type Invite } from '@/lib/invite';
import { doorMat } from '@/lib/doorMat';
import OpenInApp from './OpenInApp';

// The page an invite link opens (owner picked "a place by the door", 2026-12-24).
// WHY getting the app is the big button and opening it the small one: most
// people who are invited don't have Stridemind, and the first version's big
// button did nothing for them.
// It only READS the invite: message apps open links by themselves to draw a
// preview, so merely opening the page must never use the link up.

type Props = { params: Promise<{ token: string }> };

function headline(invite: Invite): string {
  if (invite.state === 'dead') return 'This invitation has stopped working.';
  if (invite.state === 'unknown') return 'Someone you know is saving you a place.';
  return invite.groupName
    ? `${invite.firstName} is saving you a place in ${invite.groupName}.`
    : `${invite.firstName} is saving you a place.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  const title = headline(await readInvite(token));
  const description = 'Stridemind is an app that trains your mind while you walk, or while you sit at home.';
  return {
    title,
    description,
    // Private to the person it was sent to. No canonical and no og:url either:
    // both would write the key into places it has no reason to be.
    robots: { index: false, follow: false },
    referrer: 'no-referrer',
    openGraph: { title, description, siteName: 'Stridemind', images: ['/invite-preview'] },
  };
}

function Mat({ name, dead }: { name: string | null; dead: boolean }) {
  // A name too long for its half of the mat is left to the headline.
  const fits = name && Array.from(name).length <= 14 ? name : null;
  return (
    <svg
      viewBox="0 0 390 392"
      role="img"
      aria-label={dead ? 'A pair of walking shoes on a door mat' : 'A pair of walking shoes on a door mat, with an empty place beside them'}
      className="block w-full"
    >
      {doorMat({ saved: !dead })}
      {fits && <text x="123" y="296" textAnchor="middle" className="font-display" fontSize={Array.from(fits).length > 9 ? 15 : 20} fill="#FFFFFF">{fits}</text>}
      {!dead && <text x="269" y="296" textAnchor="middle" className="font-display" fontSize="20" fill="#FFFFFF">You</text>}
    </svg>
  );
}

export default async function InvitePage({ params }: Props) {
  const { token } = await params;
  const invite = await readInvite(token);
  const ua = (await headers()).get('user-agent') ?? '';
  const android = /android/i.test(ua);
  const phone = android || /iphone|ipod/i.test(ua);
  const name = invite.state === 'live' ? invite.firstName : null;

  // Android gets the intent form of the same address: with the app missing,
  // the phone opens Google Play by itself instead of doing nothing.
  const safe = encodeURIComponent(token);
  const appLink = android
    ? `intent://with/${safe}#Intent;scheme=stridemind;package=com.ibrzsh.stridemind;end`
    : `stridemind://with/${safe}`;

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col">
      <div className="overflow-hidden sm:mt-8 sm:rounded-3xl">
        <Mat name={name} dead={invite.state === 'dead'} />
      </div>
      <div className="flex flex-col gap-4 px-6 pb-6 pt-6">
        <h1 className="font-display text-[33px] leading-[38px] [overflow-wrap:anywhere]">{headline(invite)}</h1>

        {invite.state === 'dead' ? (
          <>
            <p className="text-[17px] leading-relaxed text-gray-800">
              Invitations stop working after a while, and some can only be used once. The person who sent it can send you a new one from their app.
            </p>
            {/* Someone who already used their link and taps it again lands here
                too, so this must not read as if their connection has ended. */}
            <p className="text-[17px] leading-relaxed text-gray-800">
              If you have already connected, nothing has changed. You will find each other in the app.
            </p>
            {phone && <a href="stridemind://" className="btn btn-sage w-full min-h-[54px] !rounded-full text-lg">Open Stridemind</a>}
          </>
        ) : (
          <>
            <p className="text-[17px] leading-relaxed text-gray-800">
              Stridemind is an app that trains your mind while you walk, or while you sit at home. You each do your own, and then see how you{' '}
              {invite.state === 'live' && invite.groupName ? 'all' : 'both'} did.
            </p>
            {phone ? (
              <>
                <a href={android ? PLAY_STORE_URL : APP_STORE_URL} className="btn btn-sage mt-1 w-full min-h-[56px] gap-2.5 !rounded-full text-lg">
                  {android ? <GooglePlayIcon /> : <AppleIcon />}Get the free app
                </a>
                <p className="text-center text-base text-gray-700 [overflow-wrap:anywhere]">
                  Then come back and tap {name ? `${name}'s link` : 'the link'} again.
                </p>
                <OpenInApp href={appLink} />
              </>
            ) : (
              <p className="rounded-2xl bg-teal-soft px-5 py-4 text-[17px] text-teal-deep">
                Stridemind is a phone app. Please open this link on your iPhone or Android phone.
              </p>
            )}
          </>
        )}
      </div>
      {/* Plain links, so leaving this page is a full load that starts the rest
          of the site clean. */}
      <p className="mt-auto px-6 pb-7 text-center text-sm text-gray-600">
        <a href="/" className="underline">stridemind.app</a> · <a href="/privacy-policy" className="underline">Privacy</a>
      </p>
    </div>
  );
}
