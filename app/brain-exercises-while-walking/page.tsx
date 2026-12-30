import type { Metadata } from 'next';
import Link from 'next/link';
import { CAZZOLLI_2026, EGM_2025 } from '@/lib/citations';
import PageHero from '@/components/PageHero';
import { WalkingExercisesScene } from '@/components/art/Scenes';
import StoreButtons from '@/components/StoreButtons';

// WHY THIS PAGE EXISTS (2026-12-25)
// Thinking while walking is what the app does, and no page here was about it. In
// 90 days Search Console showed the site once for a "while walking" search, and
// the outreach pass of 2026-12-25 found we are not on page one for "brain
// exercises while walking", where the pages that do rank are physio blogs.
//
// KNOW THIS BEFORE JUDGING ITS TRAFFIC: keyword data on 2026-12-04 (DataForSEO,
// US) had no measurable monthly volume for any "... while walking" phrase, and
// about 70 to 90 a month for "walking for brain health" and "walking and brain
// function". The page earns its place as the one to link from pitches and for AI
// answers to cite. Don't read a low visit count as a failure of the copy, and
// don't build more pages on these phrases expecting search visits.
//
// HOW IT DIFFERS from its neighbours, so they don't compete: /brain-games-for-
// seniors is games to play anywhere, /blog/what-is-dual-task-training explains
// the term. Every exercise here needs a walk: house numbers, street signs, the
// way home. They run in the order of a walk (out, middle, home), easy ones first.
//
// INDOORS (owner, 2026-12-29): a walk can be a hallway or a treadmill, and in cold
// months that is where many people walk. Five of the nine leaned on a street, so
// each of those has its own indoor version. A single "indoors works too" would
// have left people looking for house numbers in a hallway.
//
// CLAIM DISCIPLINE: "ranked highest", never "best" or "most effective"
// (CAZZOLLI_2026 in lib/citations.ts says why), and nothing about preventing
// decline. SAFETY comes before the exercises on purpose, because the reader is
// about to be walking near roads while thinking about something else.

const PAGE_URL = 'https://stridemind.app/brain-exercises-while-walking';
const TITLE = 'Brain Exercises to Do While Walking: 9 for Your Next Walk';
const DESCRIPTION =
  'Nine brain exercises to do while walking, outside or indoors, in a hallway or on a treadmill. You need no screen, and there is a harder version of each.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

type Exercise = {
  name: string;
  howTo: string;
  harder: string;
  // Only where the exercise as written needs a street.
  indoors?: string;
  // Plain <details>: no JavaScript, and the answer stays in the HTML.
  tryIt?: { prompt: string; answer: string };
};

type Part = {
  label: string;
  title: string;
  intro: string;
  theme: 'honey' | 'teal' | 'green';
  exercises: Exercise[];
};

const PARTS: Part[] = [
  {
    label: 'The first few minutes',
    title: 'On the way out',
    intro: 'Start with easy ones while your legs find their pace.',
    theme: 'honey',
    exercises: [
      {
        name: 'The list at the front door',
        howTo:
          'Before you leave, choose four things you need to buy or do this week and say them out loud once. Carry them in your head, and say them again when you are halfway around.',
        harder: 'Say them in reverse order, or carry six things.',
      },
      {
        name: 'Alphabet street',
        howTo:
          'Find the letters of the alphabet in order on the signs, storefronts and license plates you pass. You need an A before you can look for a B.',
        harder: 'Start at Z and work backwards.',
        indoors:
          'Name a food for each letter instead, from A to Z. You can do this one anywhere, even on a treadmill.',
      },
      {
        name: 'Twenty-second lists',
        howTo:
          'Choose a group, such as vegetables or things in a kitchen. Name as many as you can in about twenty seconds, then walk for a minute and choose another group.',
        harder: 'Swap between two groups as you go: a vegetable, an animal, a vegetable, an animal.',
      },
    ],
  },
  {
    label: 'Once you are into your stride',
    title: 'In the middle of the walk',
    intro: 'These ask you to work something out or keep track of it as you go.',
    theme: 'teal',
    exercises: [
      {
        name: 'House number sums',
        howTo:
          'Read the number on a house and add its digits together. Number 47 is four plus seven, which makes eleven. Do the same for the next house you pass.',
        harder: 'Keep one running total for the whole street.',
        indoors:
          'Use the time on a clock. At 10:47, add one, zero, four and seven to make 12. Look again a few minutes later and add up the new time.',
        tryIt: {
          prompt: 'You pass number 58 and then number 36. What is your running total?',
          answer: '22. Five plus eight is 13, three plus six is 9, and together they make 22.',
        },
      },
      {
        name: 'Three counts at once',
        howTo:
          'Choose three things to look out for, such as red doors, dogs and bicycles. Keep a separate count of each one until you get home.',
        harder: 'Add a fourth, or start one of the counts at 20 and take one away each time.',
        indoors:
          'Count your laps, the doorways you pass and the times you turn left. On a treadmill, listen to the radio and count three words you choose before you start.',
      },
      {
        name: 'Count back in step',
        howTo:
          'Start at 90 and take away four, saying one number every fourth step. If you lose your place, pick any number and carry on.',
        harder: 'Start at 100 and take away seven.',
        tryIt: {
          prompt: 'Start at 90 and take away four each time. What is the fifth number you say?',
          answer: '70. The numbers are 86, 82, 78, 74 and 70.',
        },
      },
      {
        name: 'The clock ahead',
        howTo:
          'Look at the time, then work out what it will be after a few things you might do: a walk to the store, a cup of coffee, the walk home.',
        harder: 'Work backwards from when you need to be home to when you should turn around.',
        tryIt: {
          prompt: 'It is 10:40. You walk for 35 minutes and stop for coffee for 25. What time is it?',
          answer: '11:40. The walk takes you to 11:15, and the coffee takes you to 11:40.',
        },
      },
    ],
  },
  {
    label: 'The last stretch',
    title: 'On the way home',
    intro: 'These use what you have already walked past.',
    theme: 'green',
    exercises: [
      {
        name: 'What comes next',
        howTo:
          'If you are walking back the way you came, name what is around each bend before you reach it: the blue gate, the bus stop, the big tree. Then see whether you were right.',
        harder: 'Before you turn around, name five things in the order you will meet them.',
        indoors:
          'Before you walk into each room, name three things you will see from the doorway. On a treadmill, picture a walk you know well and name what comes next along it.',
      },
      {
        name: 'Tell the walk back',
        howTo:
          'When you reach your front door, tell someone, or yourself, five things you saw today in the order you saw them.',
        harder: 'Tell them in reverse, from your door back to where you began.',
        indoors:
          'When you finish, say five of the answers you gave during your walk, in the order you gave them.',
      },
    ],
  },
];

const THEMES: Record<Part['theme'], { band: string; tile: string; accent: string; ring: string }> = {
  honey: { band: 'bg-[#FDF6E7]', tile: 'bg-[#E0A53A]', accent: 'text-[#9A6A16]', ring: 'border-[#F3DFB4]' },
  teal: { band: 'bg-[#EAF4F3]', tile: 'bg-[#2F7F7A]', accent: 'text-[#22605C]', ring: 'border-[#CBE3E1]' },
  green: { band: 'bg-brand-muted', tile: 'bg-brand', accent: 'text-brand', ring: 'border-brand-light' },
};

const SAFETY = [
  'Outdoors, choose a quiet, even route that you already know, in daylight. If it is icy, walk indoors that day.',
  'Stop the exercise at every crossing and start it again on the other side.',
  'If you feel unsteady, let the thinking go and just walk.',
  'If you have had a recent fall, or have a condition that affects your balance, talk with your doctor first.',
];

const INDOORS = [
  {
    title: 'A hallway, or a loop through your rooms',
    body: 'Walk up and down, or from room to room. Clear away rugs, cords and anything else you could trip on, turn the lights on, and take your time at each turn.',
  },
  {
    title: 'A treadmill',
    body: 'Get comfortable with the walking first, then add an exercise. Choose a slow speed you are used to, clip on the safety key if there is one, and stay close enough to hold the rail.',
  },
  {
    title: 'A mall or a large store',
    body: 'The floor is even, it is warm, and there are signs, doors and people to count. A quiet time of day makes it easier to keep your place.',
  },
];

const QA = [
  {
    q: 'What can I do to exercise my brain while walking?',
    a: 'Give your mind one clear job that needs no screen. Add up the digits in house numbers, name as many vegetables as you can in twenty seconds, carry a short list in your head, or count back from 90 in fours. Begin with an easy one and change it every few minutes.',
  },
  {
    q: 'Can I do brain exercises while walking indoors or on a treadmill?',
    a: 'Yes. A hallway, a loop through your rooms, a mall or a treadmill all work. Lists, counting back and working out the time need nothing around you, and the exercises on this page that use a street each have an indoor version. On a treadmill, keep to a slow speed you are used to and stay close enough to hold the rail.',
  },
  {
    q: 'What games can I play while walking alone?',
    a: 'Alphabet street, three counts at once and what comes next all work well alone, because the walk itself gives you the questions. You can say your answers out loud or keep them in your head.',
  },
  {
    q: 'What if I am walking with someone?',
    a: 'Take turns. One of you chooses the group for a twenty-second list and the other answers, or you each keep your own count of red doors and compare at the end.',
  },
  {
    q: 'How long should I do brain exercises on a walk?',
    a: 'There is no agreed amount. A few minutes at a time, with ordinary walking in between, is a comfortable way to begin. You can add more once it feels easy.',
  },
  {
    q: 'Is this the same as dual-task training?',
    a: 'Yes. Dual-task training is the name researchers use for doing a thinking task and a physical one at the same time, and walking while you work something out is a common example.',
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${PAGE_URL}#webpage`,
    url: PAGE_URL,
    name: TITLE,
    description: DESCRIPTION,
    isPartOf: { '@id': 'https://stridemind.app/#website' },
    about: { '@id': 'https://stridemind.app/#app' },
    citation: [CAZZOLLI_2026.reference, EGM_2025.reference],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: QA.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
      { '@type': 'ListItem', position: 2, name: 'Brain Exercises While Walking' },
    ],
  },
];

const LINK = 'text-brand underline underline-offset-2 hover:text-brand-dark';

export default function WalkingBrainExercisesPage() {
  // Numbered straight through the three parts, so "exercise 6" means one thing.
  const firstNumber = PARTS.map((_, i) => PARTS.slice(0, i).reduce((n, p) => n + p.exercises.length, 1));

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <div className="pt-24">
        <PageHero badge="On a walk" title="Brain exercises to do while walking" art={<WalkingExercisesScene />}>
          <p>
            The easiest brain exercises to do while walking use what is already around you: house
            numbers, street signs, the way home. Here are nine, in the order of a walk. You can do
            all of them indoors too, in a hallway or on a treadmill. None of them needs a screen,
            and each has a harder version for when it starts to feel easy.
          </p>
        </PageHero>

        <section className="bg-canvas py-14 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-7 sm:p-8 border-l-4 border-brand shadow-sm">
            <h2 className="font-display text-3xl text-gray-900 mb-4 leading-tight">Before you set off</h2>
            <ul className="space-y-2 text-lg text-gray-700 leading-relaxed list-disc pl-5">
              {SAFETY.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="indoors" className="scroll-mt-20 bg-brand-muted py-16 px-6 border-b border-brand-light">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-3 leading-tight">
              Your walk can be indoors
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8 max-w-3xl">
              When it is cold, wet or dark outside, you can still walk and think at the same time.
              Any of these will do, and each exercise that needs a street has an indoor version below.
            </p>
            <div className="grid gap-5 md:grid-cols-3">
              {INDOORS.map((place) => (
                <div key={place.title} className="bg-white rounded-3xl p-6 border border-brand-light shadow-sm">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 leading-snug">{place.title}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">{place.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {PARTS.map((part, p) => {
          const t = THEMES[part.theme];
          return (
            <section key={part.title} className={`${t.band} py-16 sm:py-20 px-6`}>
              <div className="max-w-3xl mx-auto">
                <p className={`text-sm font-semibold uppercase tracking-wider mb-2 ${t.accent}`}>{part.label}</p>
                <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-3 leading-tight">{part.title}</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-10">{part.intro}</p>
                <ol start={firstNumber[p]} className="space-y-5 list-none">
                  {part.exercises.map((ex, i) => (
                    <li
                      key={ex.name}
                      className={`bg-white rounded-3xl p-6 sm:p-8 border ${t.ring} shadow-sm flex gap-5 sm:gap-6`}
                    >
                      <span
                        className={`${t.tile} w-12 h-12 sm:w-14 sm:h-14 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xl font-bold`}
                        aria-hidden="true"
                      >
                        {firstNumber[p] + i}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 leading-snug">{ex.name}</h3>
                        <p className="text-lg text-gray-700 leading-relaxed mb-3">{ex.howTo}</p>
                        <p className="text-gray-800 leading-relaxed">
                          <span className="font-semibold">Make it harder: </span>
                          {ex.harder}
                        </p>
                        {ex.indoors && (
                          <p className="text-gray-800 leading-relaxed mt-3">
                            <span className={`font-semibold ${t.accent}`}>Indoors: </span>
                            {ex.indoors}
                          </p>
                        )}
                        {ex.tryIt && (
                          <details className={`group mt-5 rounded-3xl border ${t.ring} ${t.band}`}>
                            <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-4 flex items-center justify-between gap-4">
                              <span className="text-lg text-gray-900">
                                <span className={`font-semibold ${t.accent}`}>Try one now: </span>
                                {ex.tryIt.prompt}
                              </span>
                              <span className={`flex-shrink-0 text-sm font-semibold ${t.accent} group-open:hidden`}>Show answer</span>
                              <span className={`flex-shrink-0 text-sm font-semibold ${t.accent} hidden group-open:inline`}>Hide</span>
                            </summary>
                            <p className="px-5 pb-5 text-lg text-gray-800 leading-relaxed">{ex.tryIt.answer}</p>
                          </details>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          );
        })}

        {/* WHY embedded and not a link (owner, 2026-12-29): the player here shows no
            view count, and the walking side can be tried without installing. WHY it
            starts at 3:07: that is the first game, and the safety talk before it is
            already at the top of this page. #follow-along is the address given out
            in emails, so keep the id. */}
        <section id="follow-along" className="scroll-mt-20 bg-[#EAF4F3] py-16 sm:py-20 px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl sm:text-5xl text-gray-900 mb-3 leading-tight">
              Follow along with five walking games
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              If you would like someone to lead you, press play and start walking, outside, along a
              hallway or on a treadmill. The video begins at the first of five games. You only need to
              listen, so you can keep your eyes on where you are going.
            </p>
            <div className="aspect-video rounded-3xl overflow-hidden border border-[#CBE3E1] shadow-sm bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/Jp1AiPHLGzw?start=187&rel=0"
                title="Five brain games to play while walking, a follow-along video"
                loading="lazy"
                allow="encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              Walking and brain health: what the research says
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Moving is good for your thinking, and giving your mind a job while you move looks
              better still. {CAZZOLLI_2026.finding} That comes from a 2026 analysis of 87 randomized
              trials. The combined training in those trials included dance, tai chi and active video
              games as well as walking, and its lead over thinking exercises done alone was too small
              to be certain about.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              There is a second reason to try it. Everyday life keeps asking you to think and walk at
              the same time, at a crossing or in a busy store, and that can be practiced. A 2025
              review of 44 trials found that this kind of training improved balance in older adults.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              None of this shows that an exercise can prevent memory loss, and we don&rsquo;t claim
              that. You can read the studies on our{' '}
              <Link href="/science" className={LINK}>science page</Link>, or start with our plain
              guide to <Link href="/blog/what-is-dual-task-training" className={LINK}>dual-task training</Link>.
            </p>
          </div>
        </section>

        <section className="bg-brand-muted py-16 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              If you would like someone else to ask the questions
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Stridemind is our app for exactly this. A calm voice asks you the questions through
              your headphones while you walk, and gives you time to think. Your phone stays in your
              pocket. Every day there is a new Striddle, one spoken mystery to work out, and you
              can try a whole one on our{' '}
              <Link href="/daily-brain-games" className={LINK}>daily brain games</Link> page. For
              games to play in a chair, see our{' '}
              <Link href="/brain-games-for-seniors" className={LINK}>ten screen-free brain games</Link>.
            </p>
          </div>
        </section>

        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-10 leading-tight">Common questions</h2>
            <div className="space-y-4">
              {QA.map((item) => (
                <div key={item.q} className="bg-white rounded-3xl p-7 border border-brand-light shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{item.q}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand-muted py-12 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl text-gray-900 mb-4 leading-tight">Sources</h2>
            <ul className="space-y-3 text-gray-700 leading-relaxed">
              {[CAZZOLLI_2026, EGM_2025].map((c) => (
                <li key={c.id}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline">
                    {c.reference}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-20 px-6" style={{ backgroundColor: '#3D6B35' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Take a mystery on your next walk.
            </h2>
            <p className="text-xl text-green-100 mb-9 leading-relaxed">
              Stridemind is free to download on the App Store and Google Play, and Striddle is free
              every day.
            </p>
            <StoreButtons buttonClassName="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg" />
          </div>
        </section>
      </div>
    </>
  );
}
