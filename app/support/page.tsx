import type { Metadata } from 'next';
import Link from 'next/link';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';

export const metadata: Metadata = {
  title: 'Support — Stridemind: Brain & Balance',
  description:
    'Help with Stridemind: getting started, managing or cancelling your subscription, fixing common problems, and reaching a real person.',
  alternates: { canonical: 'https://stridemind.app/support' },
  openGraph: {
    title: 'Stridemind Support',
    description:
      'Getting started, managing or cancelling your subscription, fixing common problems, and reaching a real person.',
    url: 'https://stridemind.app/support',
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

// This page doubles as the App Store Connect and Google Play support URL, so
// it answers the questions store review and skeptical customers check first:
// how to cancel, how billing works, and how to reach a human. Every claim is
// constrained by the app: billing runs through the store the app came from
// (RevenueCat under the hood, but the user-facing truth is their Apple ID or
// Google account), the only trial is 7 days on the yearly plan (2026-12-10), sessions stream audio and need a
// connection, and password reset is email-based.
// 2026-12-05, Android live on Google Play: every iPhone-only step gained its
// Android twin. Android paths name the Settings app's Apps list, which is the
// same on Samsung and Pixel phones.
const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
    { '@type': 'ListItem', position: 2, name: 'Support' },
  ],
};

const COMMON_PROBLEMS = [
  {
    title: 'There is no sound during my stride',
    body: 'First check that your earbuds are connected to your phone and that the volume is up. If you are using Bluetooth earbuds, open their case, close it again, and reconnect. Then press play on the stride once more. If you still hear nothing, restarting the app usually clears it.',
  },
  {
    title: 'The audio stops or stutters on my walk',
    body: 'Strides stream their audio, so you need a data connection or wifi during your session. If your walking route has weak signal in places, the audio can pause until the connection returns. Checking that you have signal before you head out is the most reliable fix.',
  },
  // The own-audio entries follow the device tests: spoken audio pauses, music
  // is lowered, a task waits while the walker is stopped or their audio is
  // paused, and each listening app decides for itself whether to resume.
  {
    title: 'My podcast or audiobook did not come back after a task',
    body: 'Your listening app decides for itself when to start playing again, and it usually takes a second or two. If it stays quiet, press play in your listening app or on your earbuds. We have tested Apple Podcasts and Spotify. If another app keeps doing this, please email us and tell us which app it is, so we can look into it.',
  },
  {
    title: 'My music did not pause during a task',
    body: 'That is how it is meant to work. Your phone lets Stridemind pause spoken audio, but music can only be made quieter, so it plays softly under the task and returns to its usual volume afterward.',
  },
  {
    title: 'A task did not arrive when I expected it',
    body: 'A task waits while you are standing still or while your audio is paused, so it never starts when you are not walking and listening. It starts as soon as you are moving and your audio is playing again. A task that has already started plays to its end if you stop, unless you turn on End a task when I stop walking, which you can find in Settings, under When I stop walking. You can change how often tasks arrive in Settings, under Your own audio.',
  },
  // Story help, 2026-12-04: how chapters open (app lib/storyShelf.ts) and the
  // spoken answers switch (app/settings), matching the privacy page.
  {
    title: 'My next story chapter has not opened',
    body: 'The first chapter opens after your first walk, and each one after that opens as your walks add up, once you have finished the chapter before it. Chapters 1 and 2 are free, and the rest are part of Premium. You need an account to play the story.',
  },
  {
    title: 'Stridemind is not hearing my spoken answers',
    body: 'Check that Answer out loud is turned on under Story chapters in the app\u2019s Settings, and that Stridemind is allowed to use the microphone. On an iPhone that is in Settings, under Stridemind. On an Android phone it is in Settings, under Apps, then Stridemind, then Permissions. Wearing earbuds or headphones helps. An answer that is not caught is never counted as wrong, and the chapter carries on.',
  },
  {
    title: 'I would rather not answer out loud',
    body: 'You do not have to. Turn Answer out loud off under Story chapters in the app\u2019s Settings, and the chapters play as ordinary listening. Our privacy policy explains what happens to the sound when it is on.',
  },
  {
    title: 'I forgot my password',
    body: 'On the sign-in screen, use the password reset option and we will email you a link to choose a new one. The email goes to the address you signed up with, and it is worth checking your spam folder if it does not arrive within a few minutes.',
  },
  {
    title: 'My reminders are not arriving',
    body: 'Notifications need permission twice: once inside the Stridemind app, under Settings and then Notifications, and once in your phone\u2019s own Settings. On an iPhone that is under Notifications and then Stridemind, and on an Android phone under Apps, then Stridemind, then Notifications. If either one is off, reminders stay silent.',
  },
];

export default function SupportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="pt-24">
        {/* Hero */}
        <section className="bg-canvas py-16 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto text-center">
            <span className="eyebrow">
              Support
            </span>
            <h1 className="font-display text-5xl sm:text-6xl text-gray-900 mb-6 leading-tight">
              How can we help?
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              The answers to the most common questions are below, and a real person reads every
              email if you need more than that.
            </p>
          </div>
        </section>

        {/* Getting started */}
        <section className="bg-brand-muted py-16 px-6">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-3xl text-gray-900 mb-5 leading-tight">
              Getting started
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Download Stridemind from the{' '}
              <a href={APP_STORE_URL} className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors">
                App Store
              </a>{' '}
              on an iPhone or from{' '}
              <a href={PLAY_STORE_URL} className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors">
                Google Play
              </a>{' '}
              on an Android phone, and put in your earbuds. You can take your first walk before creating an account.
              Start today&apos;s Striddle from the Home screen or the top of the Library, press play,
              and put your phone in your pocket. Walt gives you five clues, and you ask him questions out loud.
              If you can use a podcast app, you already know how to use Stridemind. On days indoors,
              open the At home tab in the Library to play Striddle from your chair, or for
              sessions you can do sitting down or standing with a table or desk to hold.
            </p>
          </div>
        </section>

        {/* Subscription */}
        <section className="bg-canvas py-16 px-6 border-b border-gray-100">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-3xl text-gray-900 mb-6 leading-tight">
              Your subscription
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">How to cancel</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  On an iPhone, open Settings, tap your name at the top, then tap Subscriptions and
                  choose Stridemind. Tap Cancel Subscription. On an Android phone, open the Google
                  Play Store app, tap your profile picture, tap Payments and subscriptions, then
                  Subscriptions, choose Stridemind, and tap Cancel subscription. Either way, your
                  access continues until the end of the period you already paid for, and nothing
                  else is charged after that.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">How billing works</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  All billing runs through the store you downloaded Stridemind from: your Apple ID
                  on an iPhone, or your Google account on an Android phone, the same way as any
                  other purchase there.
                  We never see or store your card details. The yearly plan starts with a 7-day
                  free trial for new subscribers. If you cancel before the trial ends, you are not
                  charged, and the app shows the date before you start it. Monthly has no trial, so
                  nothing starts billing unless you chose it yourself.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Refunds</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Because the store handles the billing, refund requests go to the store directly.
                  On an iPhone, go to{' '}
                  <a
                    href="https://reportaproblem.apple.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors"
                  >
                    reportaproblem.apple.com
                  </a>
                  . Sign in with your Apple ID, find the Stridemind charge, and choose Request a
                  Refund. Apple usually answers within a day or two. On an Android phone, Google
                  explains how to ask for a refund on its{' '}
                  <a
                    href="https://support.google.com/googleplay/answer/2479637"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors"
                  >
                    Google Play refunds page
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Common problems */}
        <section className="bg-brand-muted py-16 px-6">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-3xl text-gray-900 mb-8 leading-tight">
              Common problems, quick fixes
            </h2>
            <div className="space-y-5">
              {COMMON_PROBLEMS.map((item) => (
                <div key={item.title} className="card p-7">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-canvas py-16 px-6 border-b border-gray-100">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl text-gray-900 mb-4">Still stuck? Email us.</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-3">
              Write to us and a real person will reply. Including your phone model, its software
              version, and what happened helps us fix things on the first try.
            </p>
            <a
              href="mailto:appstridemind@gmail.com"
              className="btn btn-sage text-base mt-3"
            >
              appstridemind@gmail.com
            </a>
          </div>
        </section>

        {/* Footer note */}
        <section className="bg-gray-50 py-12 px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-base text-gray-600 leading-relaxed">
              Stridemind is a wellness app, not a medical device. If you have a diagnosed balance
              condition or a recent fall behind you, please talk with your physician before
              training. You may also want our{' '}
              <Link href="/#faq" className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors">
                frequently asked questions
              </Link>
              ,{' '}
              <Link href="/privacy-policy" className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors">
                privacy policy
              </Link>
              , or{' '}
              <Link href="/terms-of-service" className="text-brand font-medium underline underline-offset-2 hover:text-brand-dark transition-colors">
                terms of service
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
