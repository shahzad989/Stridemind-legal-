import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { AppleIcon, GooglePlayIcon } from '@/components/StoreIcons';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';
import { readInvite, type Invite } from '@/lib/invite';
import OpenInApp from './OpenInApp';

// The page an invite link opens (owner approved the drawing, 2026-12-24).
// One button for someone who has the app, two steps for someone who doesn't.
// It only READS the invite: message apps open links by themselves to draw a
// preview, so merely opening the page must never use the link up.

type Props = { params: Promise<{ token: string }> };

function headline(invite: Invite): string {
  if (invite.state === 'dead') return 'This invitation has stopped working.';
  if (invite.state === 'unknown') return 'Someone you know would like to share Stridemind with you.';
  return invite.groupName
    ? `${invite.firstName} would like you to join ${invite.groupName} on Stridemind.`
    : `${invite.firstName} would like to share Stridemind with you.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { token } = await params;
  const title = headline(await readInvite(token));
  const description = 'You each do your own, and see how the other is getting on.';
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

function Paths({ initial }: { initial: string }) {
  return (
    <svg viewBox="0 0 390 190" role="img" aria-label="Two walking paths that meet and carry on as one" className="block w-full">
      <rect width="390" height="190" fill="#FBE6C4" />
      <circle cx="300" cy="46" r="22" fill="#F2B85A" />
      <path d="M0 92 C 90 52 190 98 390 62 L390 190 L0 190 Z" fill="#CFE0C8" />
      <path d="M0 122 C 120 96 250 130 390 104 L390 190 L0 190 Z" fill="#9CBF92" />
      <path d="M30 200 C 90 140 186 168 196 118 C 200 98 216 92 222 86 L230 86 C 226 96 214 104 212 120 C 206 176 120 166 84 200 Z" fill="#F1E4C8" />
      <path d="M360 200 C 306 150 222 168 212 120 L196 118 C 196 176 276 176 306 200 Z" fill="#F1E4C8" />
      <circle cx="100" cy="160" r="17" fill="#A8741A" />
      <text x="100" y="166" textAnchor="middle" className="font-display" fontSize="17" fill="#FFFFFF">{initial}</text>
      <circle cx="292" cy="160" r="17" fill="#2F7D78" />
      <text x="292" y="167" textAnchor="middle" className="font-display" fontSize="22" fill="#FFFFFF">+</text>
    </svg>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm text-white">
        {n}
      </span>
      <div className="flex-1 pt-0.5">{children}</div>
    </li>
  );
}

const STORE = 'inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-gray-900 px-3 font-display text-[15px] text-white';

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
        {/* Array.from keeps a first letter outside the basic alphabet whole. */}
        <Paths initial={name ? Array.from(name)[0].toUpperCase() : ''} />
      </div>
      <div className="flex flex-col gap-4 px-6 pb-6 pt-6">
        <h1 className="font-display text-[29px] leading-[35px] [overflow-wrap:anywhere]">{headline(invite)}</h1>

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
              Stridemind trains your mind while you walk, or while you sit at home. You each do your own, and see how{' '}
              {invite.state === 'live' && invite.groupName ? 'the others are' : 'the other is'} getting on.
            </p>
            {phone ? (
              <OpenInApp href={appLink} />
            ) : (
              <p className="rounded-2xl bg-teal-soft px-5 py-4 text-[17px] text-teal-deep">
                Stridemind is a phone app. Please open this link on your iPhone or Android phone.
              </p>
            )}
            <section className="card mt-2 p-5">
              <h2 className="font-display text-[19px]">If you don&apos;t have the app yet</h2>
              <ol className="mt-4 flex flex-col gap-4 text-base">
                <Step n={1}>
                  <p>Get the free app.</p>
                  <div className="mt-3 flex gap-2">
                    <a href={APP_STORE_URL} className={STORE}><AppleIcon />App Store</a>
                    <a href={PLAY_STORE_URL} className={STORE}><GooglePlayIcon />Google Play</a>
                  </div>
                </Step>
                <Step n={2}>
                  <p className="[overflow-wrap:anywhere]">
                    Go back to {name ? `${name}'s message` : 'the message'} and tap the link again.
                  </p>
                </Step>
              </ol>
            </section>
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
