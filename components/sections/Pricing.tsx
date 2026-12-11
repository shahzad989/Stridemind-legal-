'use client';

import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { AppleIcon, GooglePlayIcon } from '@/components/StoreIcons';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/stores';

// Every claim here is constrained by what the app actually ships:
// - The monthly check-in, Progress screen, history, and weekly goal are FREE
//   (deliberate product decision; the paywall never gates measurement).
// - 2026-12-10 (owner): the yearly plan has a 7-day free trial for new customers,
//   set up as an introductory offer in both stores. Monthly has no trial. Say
//   the price after the trial and that cancelling before it ends costs nothing;
//   the app's paywall states the same terms (app repo lib/trial.ts).
// - "Personalized difficulty", "session analytics", and "offline mode" are not
//   app features and were removed; do not reintroduce features the app lacks.
// - Prices match StrideMind.storekit in the app repo ($9.99/mo, $79.99/yr),
//   and the Google Play base plans carry the same prices (docs/android-launch.md).
//   If either store's pricing changes, this file must change with it.
// - The app calls sessions "strides", never "protocols".
// - One walk with your own audio is free, and it needs no account. Every walk
//   after that is Premium (owner, 2026-10-30).

// 2026-12-04: lists rewritten to what the app has now. Free: nine strides, three
// per group (app migration 057), two home sessions (lib/homeSessions.ts) and
// story chapters 1 and 2 (lib/storyShelf.ts). "New programs added every month"
// was removed because nothing in the app promises it.
// 2026-12-08 (app migration 078, the free line): free is Striddle, the streak,
// the training path, chapter 1, one own-audio walk, Walt vs June and two home
// sessions. The nine free strides became Premium that day.
const FREE_FEATURES = [
  { text: 'Striddle, five new questions every day', included: true },
  { text: 'Your training path and your streak', included: true },
  { text: 'Walt vs June, a game walk you can also play at home', included: true },
  { text: 'Two sessions you can do at home', included: true },
  { text: 'The first chapter of the story', included: true },
  { text: 'Your first walk with your own podcast, audiobook or music', included: true },
  { text: 'The monthly check-in and your whole Progress screen', included: true },
  { text: 'Every walk with your own audio', included: false },
  { text: 'Practice at your level after Striddle, and every past Striddle', included: false },
  { text: 'Every game walk, guided walk, home session and chapter', included: false },
];

const PREMIUM_FEATURES = [
  { text: 'Everything in Free', included: true },
  { text: 'Practice rounds at your level after Striddle', included: true },
  { text: 'Every past Striddle, to play any day you missed', included: true },
  { text: 'Every game walk', included: true },
  { text: 'Every walk with your own podcast, audiobook or music', included: true },
  { text: 'Every guided walk, across every intensity', included: true },
  { text: 'All nine home sessions', included: true },
  { text: 'All eight chapters of the story', included: true },
];


export default function Pricing() {
  return (
    <section id="pricing" className="bg-canvas py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-16"
        >
          <span className="eyebrow">
            Pricing
          </span>
          <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-4">
            Start free, and upgrade whenever you like.
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The app is free to download, with no credit card needed. You can train, check in,
            and watch your progress without paying anything.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Free */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="bg-gray-50 rounded-3xl p-8 border border-gray-200 flex flex-col"
          >
            <div className="mb-6">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Free</p>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold text-gray-900">$0</span>
              </div>
              <p className="text-gray-500 mt-1 text-sm">Free for as long as you like</p>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {FREE_FEATURES.map((f) => (
                <li key={f.text} className="flex items-start gap-3">
                  {f.included ? (
                    <Check size={18} className="text-brand flex-shrink-0 mt-0.5" />
                  ) : (
                    <X size={18} className="text-gray-300 flex-shrink-0 mt-0.5" />
                  )}
                  <span className={`text-base ${f.included ? 'text-gray-700' : 'text-gray-500'}`}>
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* "Download Free" with both marks: the card is narrow, so one
                button that names no store would hide the choice, and two full
                store buttons would crowd it. Two half-width buttons keep it. */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:border-gray-400 transition-colors text-base"
              >
                <AppleIcon />
                App Store
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 border-gray-300 text-gray-700 font-semibold hover:border-gray-400 transition-colors text-base"
              >
                <GooglePlayIcon />
                Google Play
              </a>
            </div>
          </motion.div>

          {/* Premium */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="bg-brand rounded-3xl p-8 border border-brand flex flex-col relative overflow-hidden shadow-xl"
          >
            {/* Glow */}
            <div
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
              style={{ background: 'rgba(255,255,255,0.08)' }}
            />

            <div className="relative mb-6">
              <p className="text-xs font-bold text-green-200 uppercase tracking-widest mb-2">Premium</p>
              <div className="flex items-end gap-2">
                <span className="text-5xl font-bold text-white">$9.99</span>
                <span className="text-green-200 mb-2">/month</span>
              </div>
              <p className="text-green-200 mt-1 text-sm">or $79.99 per year, which saves 33%</p>
              <p className="text-green-100 mt-2 text-sm">
                The yearly plan starts with a 7-day free trial. Cancel before it ends and you pay nothing.
              </p>
            </div>

            <ul className="space-y-3 mb-8 flex-1 relative">
              {PREMIUM_FEATURES.map((f) => (
                <li key={f.text} className="flex items-start gap-3">
                  <Check size={18} className="text-green-300 flex-shrink-0 mt-0.5" />
                  <span className="text-base text-green-50">{f.text}</span>
                </li>
              ))}
            </ul>

            <div className="relative grid grid-cols-2 gap-3">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white text-brand font-bold hover:bg-green-50 transition-colors text-base shadow-lg"
              >
                <AppleIcon />
                App Store
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-white text-brand font-bold hover:bg-green-50 transition-colors text-base shadow-lg"
              >
                <GooglePlayIcon />
                Google Play
              </a>
            </div>
            <p className="text-center text-green-200 text-xs mt-3">
              Billed through the App Store or Google Play. You can cancel anytime in your phone’s settings.
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
