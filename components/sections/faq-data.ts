// The single source of truth for the homepage FAQ. Lives in its own plain
// module (no 'use client') because two consumers need it: the FAQ section
// renders it, and app/page.tsx builds the FAQPage JSON-LD from it. Google
// requires marked-up questions to be visible on the page, and deriving the
// schema from the rendered list makes drift impossible. Exporting from the
// client component instead breaks the server build (client-module exports
// become client references the server cannot iterate).
//
// Answers are constrained by the app: iPhone and Android phones (no iPad build;
// Android on Google Play since 2026-12-05, in the countries in lib/stores.ts),
// strides not protocols, a 7-day free trial on the yearly plan only (since
// 2026-12-10), and the check-in/Progress/history features are free.
//
// The free and Premium answer below is the only place the homepage states
// prices since the pricing section was removed (owner, 2026-12-15). Prices match
// StrideMind.storekit in the app repo ($9.99/mo, $79.99/yr) and the Google Play
// base plans; the free list matches the app's free line (app migration 078). If
// a store price or the free line changes, change this, app/layout.tsx, llms.txt
// and ai.txt together. Always state the price after the trial, and that
// cancelling before it ends costs nothing. "Personalized difficulty", "session
// analytics" and "offline mode" are not app features.
import { PLAY_COUNTRIES } from '@/lib/stores';

export const FAQS = [
  {
    q: 'What is dual-task walking training?',
    a: 'Dual-task walking training means performing a cognitive task, such as number recall, pattern recognition, or memory challenges, while walking at the same time. This combination trains the brain and body to coordinate under real-world conditions, which is exactly the challenge older adults face when navigating everyday environments.',
  },
  {
    q: 'Can Stridemind really reduce fall risk?',
    a: 'The approach behind Stridemind is supported by a 2025 meta-analysis in European Geriatric Medicine covering 44 studies and 2,782 older adults, which found that dual-task training significantly improves dynamic balance and functional mobility and reduces fall frequency. Stridemind itself is a wellness app, not a medical device, and individual results vary.',
  },
  {
    q: 'What makes Stridemind different from other brain training apps?',
    a: 'Most brain training apps are screen-based and sedentary. Stridemind is built for movement, so the cognitive exercises are done while you walk. This dual-task approach targets the attention-and-movement interference that drives many falls, an approach research links to better balance and lower fall risk. It is audio-first, requires no screen interaction during sessions, and is designed for adults who want to age well.',
  },
  // The four own-audio questions are limited to what the device tests showed
  // (docs/own-audio-walks-plan.md in the app repo). Only Apple Podcasts and
  // Spotify are tested, so never write "any app" until more have been.
  {
    q: 'Can I listen to my own podcast, audiobook or music on my walk?',
    a: 'Yes. You start your audio in the app you already use, and every few minutes Stridemind pauses it or lowers it for a short thinking task of about a minute. Then your audio comes back by itself. You can choose how often tasks arrive, and a task waits if you have stopped walking. Your first walk like this is free, and you do not need an account to try it.',
  },
  {
    q: 'Which listening apps work with Stridemind?',
    a: 'We have tested Apple Podcasts and Spotify, and podcasts in both pause and come back by themselves. Other apps should behave the same way, but each app decides for itself what happens after a pause, and we have not tested them all yet. If your audio does not come back after a task, pressing play in your listening app will bring it back.',
  },
  {
    q: 'Does Stridemind pause my music too?',
    a: 'Your music gets quieter during a task instead of stopping, and it returns to its usual volume afterward. Podcasts and audiobooks pause completely, because your phone treats spoken audio and music differently.',
  },
  {
    q: 'Can Stridemind see what I am listening to?',
    a: 'No. Stridemind can only tell whether something is playing, so it knows when to wait for you. It cannot tell which show, book or song it is, or which app is playing it.',
  },
  // The three questions below were added because they are the ones people
  // actually type before they know what to call this. "Is it a fitness app",
  // "can I set it up for my mother", and "do I need anything" come up ahead of
  // any clinical phrasing, and the FAQ previously answered none of them.
  {
    q: 'What is the difference between a fall prevention app and a fitness app?',
    a: 'A fitness app measures activity, such as steps, distance, or heart rate. Stridemind is not measuring your walk, it is changing what you do during it by giving your mind a task while you move. The goal is not more exercise but better coordination between thinking and moving, which is the specific thing that gives way in most falls.',
  },
  {
    q: 'Can I set this up for my mother or father?',
    a: 'Yes. Setting it up together on a visit works better than sending a link, because the first session is easier with someone there. After that it runs on its own: they press play, put the phone in a pocket, and walk. There is nothing they need to watch or tap during a walk.',
  },
  {
    q: 'Do I need any equipment?',
    a: 'Only a phone, an iPhone or an Android phone, and a pair of earphones. There is no wearable to buy, no treadmill, and nothing to set up at home. The training happens on whatever walk you already take, which is deliberate, because a programme that needs equipment is a programme most people stop doing.',
  },
  {
    q: 'Does it work on Android?',
    // Android 7.0 = minSdk 24 in the app's build (Expo SDK 54 default).
    a: `Yes. Stridemind is on Google Play for Android phones running Android 7.0 or later, in ${PLAY_COUNTRIES}. If you sign in with the same account on a new phone, your walks and progress come with you.`,
  },
  {
    q: 'Who are Walt, June and Biscuit?',
    a: 'They are your company on Stridemind. Walt is a retired history teacher, June notices things, and Biscuit is the dog. Your walks move them along a trip through San Francisco and Boston, a new story chapter opens as you go, and June sends postcards from along the way.',
  },
  {
    q: 'Do I have to talk out loud?',
    a: 'No. In story chapters you can choose to answer out loud, and the story carries on from what you say. It is off until you turn it on, and the chapters play fine without it. Our privacy policy explains what happens to the sound.',
  },
  {
    q: 'Can I use Stridemind if I cannot get out for a walk?',
    a: 'Yes. Striddle, the daily mystery, can be played from your chair, and there are sessions to do sitting down or standing with a table or desk to hold. Striddle and two of the sessions are free.',
  },
  {
    q: 'Do I need wifi or data during my walk?',
    a: 'For a guided stride, yes. Strides stream their audio, so you need a data connection or wifi on your walk. For a walk with your own audio, Stridemind only needs a connection when you start, because the tasks are saved on your phone first. Your listening app may still need its own connection.',
  },
  {
    q: 'How long are the sessions?',
    a: 'Strides run from about 4 to 10 minutes and story chapters about 9 to 11, short enough to fit into any walk. A stride ends on its own, and you can keep walking as long as you like afterward. A walk with your own audio lasts until you end it. Most people aim for a few sessions per week.',
  },
  {
    q: 'How long until I see results?',
    a: 'Clinical studies show measurable improvements in gait and dual-task performance within 6 to 8 weeks of consistent training. Consistency, a few sessions per week, matters more than session length.',
  },
  {
    q: "I'm not very tech-savvy. Is it hard to use?",
    a: 'Stridemind was designed specifically for adults who want to age well. You press play, put your phone in your pocket, and listen. There is no screen to watch during your walk. If you can use a podcast app, you can use Stridemind.',
  },
  {
    q: "What's the difference between free and premium?",
    a: "Free gives you Striddle, a new mystery every day, along with five practice questions a day, your training path, your streak, Walt's Time Machine (a game to play on a walk or at home), two home sessions, the first chapter of the story and your first walk with your own audio, plus the monthly check-in and your whole Progress screen. Premium adds as much practice as you like, every past mystery, every game walk and guided walk, every walk with your own audio, all nine home sessions and all eight chapters, for $9.99 per month or $79.99 per year. The yearly plan starts with a 7-day free trial for new subscribers, and if you cancel before it ends, you pay nothing.",
  },
  {
    q: 'Is it safe if I have a balance condition or have had a fall?',
    a: 'Stridemind is a wellness app, not a medical device. If you have a diagnosed balance condition or have recently had a fall, please talk with your physician or physical therapist before starting.',
  },
  {
    q: 'Can I cancel my subscription?',
    a: 'Yes. On an iPhone, cancel in Settings, under your name and then Subscriptions. On an Android phone, cancel in the Google Play Store app, under your profile picture, then Payments and subscriptions. Your access continues until the end of your billing period.',
  },
];
