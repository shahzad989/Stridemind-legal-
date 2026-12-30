import type { Metadata } from 'next';
import Link from 'next/link';
import { CAZZOLLI_2026, EGM_2025, EVIDENCE_LAST_VERIFIED, GAVELIN_2021, VTIME_2016 } from '@/lib/citations';
import PageHero from '@/components/PageHero';
import { TransferScene } from '@/components/art/Scenes';
import StoreButtons from '@/components/StoreButtons';

// WHY THIS PAGE EXISTS
// "Lumosity alternatives", "brain training apps that aren't just games",
// "screen-free brain training", "do brain training apps actually work" are all
// the same underlying question, and the site had no page for any of them. The
// blog post at /blog/brain-training-off-the-screen makes the positive case for
// moving brain training onto a walk; this page answers the sceptical version of
// the question, which is the one people actually type.
//
// It is a server component with no framer-motion, like /for-families and unlike
// /science. Everything is in the server HTML with nothing behind an animation
// initial state, which is what both screen readers and answer engines read.
//
// ON NAMING COMPETITORS (rule changed by the owner, 2026-12-14)
// Until 2026-12-14 this page named no products. Search Console then showed it in
// Google's top five for the questions AI assistants send while researching an
// answer ("what are the best alternatives to lumosity?" position 4.8, "how do i
// choose between lumosity and other brain training apps?" 4.5, "best brain
// training apps that actually work" 5.3), so assistants were reading a page with
// no app on it to recommend. The owner approved naming the apps ("yes name the
// apps"). The rules that came with it:
// - Every statement about another app comes from that company's own website or
//   its own App Store listing, read 2026-12-14 (APPS below, source in each WHY).
//   No third-party reviews, no prices (several companies publish none, and store
//   prices disagree with their own sites), no judgement of whether they work.
// - "Best for" is what each company says it is for, in our words.
// - Stridemind is marked as ours wherever it appears, and gets its own "skip it
//   if" line, so the table is fair enough to be worth citing.
// - The FTC's 2016 settlement with Lumos Labs stays stated as FTC fact only.

export const metadata: Metadata = {
  // TITLE RETARGETED 2026-12-03 (Search Console): the page showed 311 times in
  // 90 days for "best brain training apps that actually work" at position 6.9
  // and earned zero clicks under the old title, which asked a question instead of
  // answering the one people typed. The new title uses their words; the page
  // still answers it honestly (what works and why) rather than ranking named
  // apps, which the no-competitors rule forbids.
  // SHORTENED AND SHARPENED (draft, 2026-12-24): three weeks on, the 28 days to
  // Dec 23 show 799 views and 2 clicks, and 93 views at position 8.3 with no
  // click for "best brain training apps that actually work". The old title ran to
  // 74 characters, so Google cut it, and it never said that six apps are compared
  // side by side, which the page has done since 2026-12-14. "Best" stays out: the
  // page gives no verdicts and does not rank the apps.
  title: 'Brain Training Apps That Actually Work? 6 Compared',
  description:
    'BrainHQ, Lumosity, Elevate, CogniFit, Peak and Stridemind side by side: what each is best for, what is free, and what the research says carries into daily life.',
  alternates: { canonical: 'https://stridemind.app/brain-training-alternatives' },
  openGraph: {
    title: 'Brain Training Apps That Actually Work? 6 Compared',
    description:
      'BrainHQ, Lumosity, Elevate, CogniFit, Peak and Stridemind side by side, and what the research says carries into daily life.',
    url: 'https://stridemind.app/brain-training-alternatives',
    images: [{ url: 'https://stridemind.app/opengraph-image', width: 1200, height: 630 }],
  },
};

// The side-by-side. Facts per app, read 2026-12-14 on first-party pages only:
// BrainHQ: brainhq.com and its FAQ ("specialized exercises for memory,
//   attention, brain speed, people skills, decision-making, and navigation";
//   free version = "a free exercise every day"; "more than 100 published
//   research papers", the company's own count).
// Lumosity: lumosity.com ("takes tasks from the lab and turns them into fun
//   games", "a fresh set of games each day"; free training program offered).
// Elevate: its App Store listing by Elevate Labs (focus, memory, speaking,
//   processing speed, math; "40+ brain training games"; "a 7-day free trial as
//   well as a basic free version"). elevateapp.com redirected off-site.
// CogniFit: cognifit.com ("Standardized batteries measuring 20+ cognitive
//   skills") and its App Store listing (adaptive sessions; free: "one full
//   training session and one skill training").
// Peak: its App Store listing by Synaptic Labs ("45+ games covering six
//   categories", "Coffee Break" in "under five minutes", "basic version for
//   free or upgrade to Pro").
// Re-check these before changing a word; never add a price or a verdict.
type AppRow = {
  name: string;
  ours?: boolean;
  bestFor: string;
  howYouPlay: string;
  free: string;
};

const APPS: AppRow[] = [
  {
    name: 'Stridemind',
    ours: true,
    bestFor: 'A daily brain game with no screen, played on a walk or in a chair.',
    howYouPlay: 'A voice gives you a mystery a day (Striddle). You ask questions out loud or play in your head, phone in your pocket.',
    free: 'Striddle every day, free.',
  },
  {
    name: 'BrainHQ',
    bestFor: 'Exercises built around brain speed and attention, with the most published research behind it (over 100 papers, by the company’s count).',
    howYouPlay: 'On-screen exercises that get harder as you improve.',
    free: 'One free exercise every day.',
  },
  {
    name: 'Lumosity',
    bestFor: 'A short, varied set of games each day for memory, attention and problem solving.',
    howYouPlay: 'On-screen games based on lab tasks.',
    free: 'A free version is offered.',
  },
  {
    name: 'Elevate',
    bestFor: 'Everyday word and math skills: vocabulary, speaking, reading and mental math.',
    howYouPlay: 'A personalized workout of 3 to 5 on-screen games a day, from 40+.',
    free: 'A basic free version, and a 7-day free trial.',
  },
  {
    name: 'CogniFit',
    bestFor: 'Measuring a wide range of thinking skills, then training them.',
    howYouPlay: 'On-screen assessments and games that adapt to how you do.',
    free: 'One full training session and one skill training.',
  },
  {
    name: 'Peak',
    bestFor: 'Lots of variety in short bursts, including a workout under five minutes.',
    howYouPlay: '45+ on-screen games in six categories.',
    free: 'A basic version is free; Pro unlocks everything.',
  },
];

const QUICK_PICKS = [
  { label: 'Best screen-free pick', pick: 'Stridemind (ours)', why: 'Everything is spoken, so you can play with your eyes up, on a walk or from your chair.' },
  { label: 'Most published research', pick: 'BrainHQ', why: 'The company counts over 100 published papers on its exercises.' },
  { label: 'Best for words and mental math', pick: 'Elevate', why: 'Its games focus on vocabulary, speaking, reading and math.' },
  { label: 'Best for measuring your skills', pick: 'CogniFit', why: 'It offers assessments of 20+ thinking skills alongside training.' },
  { label: 'Best for a quick daily set of games', pick: 'Lumosity or Peak', why: 'Both build a short daily workout from a large library of games.' },
];

// Q&A REBUILT 2026-12-15 (Search Console, 28 days to 2026-12-13): Google showed
// this page in its top ten for long questions typed the way AI search writes
// them, for example "are paid brain games better than free ones?" (position 2.8),
// "do brain training apps really help with memory?" (3.7), "what are the best
// alternatives to lumosity?" (4.8), "which best brain training apps show
// measurable results?" (8.8), "what is the best alternative to generic brain
// games?" (10.1). Each of those now has its own heading in those words and a
// short answer that stands alone if an AI answer quotes it. Same rules as the
// table: facts about other apps only from APPS above, no prices, no verdicts,
// and Cazzolli says "ranked highest", never "best" (see lib/citations.ts).
const QA = [
  {
    q: 'What are the best alternatives to Lumosity?',
    a: 'It depends on what you want from it. BrainHQ has the most published research behind it (over 100 papers, by the company’s count), Elevate focuses on words and mental math, CogniFit on measuring your thinking skills, and Peak on variety in short bursts. Stridemind (ours) is the screen-free option: a voice gives you one mystery a day, and you ask questions out loud on a walk or in a chair. The table above sets them side by side.',
  },
  {
    q: 'Do brain training apps really help with memory?',
    a: 'They improve your memory for the tasks you practise, and that is real learning. Whether it carries over to remembering names or a shopping list is less certain, because gains tend to stay close to the trained task. Across 87 trials in healthy older adults, training that combined thinking and movement at the same time ranked highest for thinking skills, and every kind of training helped compared with doing nothing (Cazzolli et al., GeroScience, 2026). Most of what those trials measured was planning and switching attention rather than memory alone.',
  },
  {
    q: 'Are paid brain games better than free ones?',
    a: 'Price is not what the research measures. The trials compare kinds of training, such as thinking alone, exercise alone, or both at once, and we know of no trial that compares free apps with paid ones. How you train matters more: in a 2026 review of 87 trials, doing thinking and movement together ranked highest for thinking skills. Most apps let you try the core of them free first. Stridemind’s daily game, Striddle, is free every day.',
  },
  {
    q: 'Which brain training apps show measurable results?',
    a: 'Every app shows scores inside its games, and those scores rise with practice. Results outside the app are harder to show. CogniFit offers assessments of 20+ thinking skills, by its own description, and BrainHQ points to its published research. Stridemind has a monthly check-in that compares how well you think while walking with how well you think sitting still, so you can watch that gap change over the months. No trial has tested Stridemind itself.',
  },
  {
    q: 'How do I choose between Lumosity and other brain training apps?',
    a: 'Start with where and when you will actually train. If you like screen games at a desk, try the free versions of Lumosity, Peak, Elevate, BrainHQ and CogniFit, and keep the one you enjoy enough to open every day. If you would rather train away from a screen, or while you walk, a spoken app like Stridemind fits that. Then check what the free version includes and how carefully the company words its claims.',
  },
  {
    q: 'What is the best alternative to generic brain games?',
    a: 'Training that combines thinking with movement. A 2021 review of randomised trials ranked doing cognitive and physical training at the same time highest of the combined approaches for thinking skills (Gavelin et al., Ageing Research Reviews), and a 2026 review of 87 trials in healthy older adults ranked it highest too (Cazzolli et al., GeroScience). You can do it with no app at all: count back in threes or name things in a category while you walk. Stridemind turns it into a daily game, with a voice asking the questions.',
  },
  {
    q: 'Are there brain training apps with no ads?',
    a: 'Stridemind has no ads. Its daily game, Striddle, is free every day, and Premium, an optional subscription, adds guided walks and more games. Free versions of other apps differ a lot, so check each one’s App Store listing for what it includes.',
  },
  {
    q: 'Do brain training apps actually work?',
    a: 'They reliably make you better at the exercises inside the app. Whether that improvement carries into daily life is the part researchers argue about, and it is called the transfer problem. Practice effects are real learning, but getting quicker at a matching game does not automatically make you sharper in a busy supermarket, because the two situations ask different things of your brain.',
  },
  {
    q: 'Why are brain training apps criticised?',
    a: 'The criticism is about narrow transfer, which means gains tend to stay close to the trained task rather than spreading to everyday ability. It became a consumer-protection matter in 2016, when the US Federal Trade Commission settled with the maker of Lumosity over advertising claims the agency said were not supported by the evidence the company had.',
  },
  {
    q: 'Is there screen-free brain training for seniors?',
    a: 'Yes. Any mental task done while walking counts, including counting backwards, naming items in a category, or holding a short list in memory. Stridemind delivers this through audio so nothing needs to be watched, and there are unguided versions you can practise on your own walk without any app at all.',
  },
  {
    q: 'How is Stridemind different from Lumosity, Elevate, or BrainHQ?',
    a: 'Those are screen-based apps where you look at the phone and tap. Stridemind is spoken: a voice gives you things to work out, and you answer out loud or in your head, so it works with the phone in your pocket. Its daily game, Striddle, is one mystery a day, the same for everyone. Played on a walk, the thinking happens at the same time as the movement, which is the combination the research favours.',
  },
  {
    q: 'Does Stridemind claim to prevent dementia?',
    a: 'No. Stridemind is a wellness app, not a medical device, and it makes no claim about preventing, treating, or delaying any disease. The research it is built on shows improvements in balance, mobility, and some measures of thinking. That is the claim, and it stops there.',
  },
];

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://stridemind.app/brain-training-alternatives#webpage',
  url: 'https://stridemind.app/brain-training-alternatives',
  name: 'Brain Training Apps That Actually Work: What the Research Says',
  description:
    'The transfer-of-training criticism of seated brain games, what the evidence supports instead, and how movement-based dual-task training differs.',
  isPartOf: { '@id': 'https://stridemind.app/#website' },
  about: { '@id': 'https://stridemind.app/#app' },
};

// Article schema mirrors /science: dateModified points at the evidence
// verification date, not the build date, and author matches the visible
// byline so the structured data and the page agree.
const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': 'https://stridemind.app/brain-training-alternatives#article',
  headline: 'Brain Training Apps That Actually Work: What the Research Says',
  description:
    'The transfer-of-training criticism of seated brain games, what the evidence supports instead, and how movement-based dual-task training differs.',
  mainEntityOfPage: 'https://stridemind.app/brain-training-alternatives',
  dateModified: EVIDENCE_LAST_VERIFIED,
  author: {
    '@type': 'Person',
    '@id': 'https://stridemind.app/#founder',
    name: 'Ibrahim Shahzad',
  },
  publisher: { '@id': 'https://stridemind.app/#organization' },
  citation: [CAZZOLLI_2026.reference, EGM_2025.reference, GAVELIN_2021.reference, VTIME_2016.reference],
};

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Brain training apps compared',
  itemListElement: APPS.map((app, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: app.name,
    description: `Best for: ${app.bestFor} Free: ${app.free}`,
  })),
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://stridemind.app' },
    { '@type': 'ListItem', position: 2, name: 'Brain Training Alternatives' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: QA.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

// Rows describe the two categories, not two named products. Anything stated
// about the right-hand column is verifiable from this site; anything in the
// left-hand column is true of seated screen-based training as a format.
const COMPARISON = [
  {
    dimension: 'Where your attention goes',
    seated: 'On a screen, in a quiet room, with nothing else competing for it.',
    stridemind: 'On the path in front of you, while a voice gives your mind a separate job.',
  },
  {
    dimension: 'What your body is doing',
    seated: 'Sitting still.',
    stridemind: 'Walking, which is the activity most falls happen during.',
  },
  {
    dimension: 'How you respond',
    seated: 'Tapping or clicking, so your hands and eyes are occupied.',
    stridemind: 'Saying the answer out loud or thinking it. Nothing is tapped, and the phone stays in your pocket.',
  },
  {
    dimension: 'What it is measured against',
    seated: 'Scores and streaks inside the app.',
    stridemind: 'A monthly check-in, plus balance and mobility outcomes drawn from the research.',
  },
  {
    dimension: 'Who it is designed for',
    seated: 'General audiences, often skewing younger.',
    stridemind: 'Adults who want to age well, in pacing, voice, and session length.',
  },
];

export default function BrainTrainingAlternativesPage() {
  return (
    <>
      {[webPageJsonLd, articleJsonLd, itemListJsonLd, breadcrumbJsonLd, faqJsonLd].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="pt-24">
        {/* Hero: the page's idea as a picture beside the opening answer. The
            paragraph still stands alone as a complete answer if lifted out. */}
        <PageHero badge="The Honest Version" title="Which brain training apps actually work in everyday life?" art={<TransferScene />}>
          <p>
              In short: BrainHQ has the most published research behind it, Lumosity and Peak
              suit a quick daily set of games, Elevate leans toward words and mental math,
              CogniFit toward measuring your skills, and Stridemind (ours) is the screen-free one,
              a daily brain game you play out loud on a walk or in a chair. All of them make you
              better at their games. Whether that carries into the rest of your life is the
              question worth asking before you subscribe, and the research on it is below.
          </p>
        </PageHero>

        {/* Side by side. Near the top on purpose: answer engines and skimming
            readers take the quick picks and the table first. */}
        <section id="compare" className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              Brain training apps side by side.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              What each app is for and what you can do free, taken from each company&rsquo;s own
              website or App Store listing in December 2026. Stridemind is ours, so we have marked
              it. We have not tested whether any of these apps, ours included, improves everyday
              life; that question is the rest of this page. You can play a whole day of
              Stridemind&rsquo;s daily game, one mystery with five clues, on our{' '}
              <Link href="/daily-brain-games" className="text-brand underline underline-offset-2 hover:text-brand-dark">
                daily brain games
              </Link>{' '}
              page.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 mb-10">
              {QUICK_PICKS.map((q) => (
                <div key={q.label} className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm">
                  <p className="text-sm font-semibold text-brand uppercase tracking-wider mb-1">{q.label}</p>
                  <p className="text-xl font-bold text-gray-900 mb-2">{q.pick}</p>
                  <p className="text-gray-600 leading-relaxed">{q.why}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Apps side by side">
              <table className="w-full border-collapse bg-white rounded-3xl overflow-hidden shadow-sm">
                <thead>
                  <tr className="bg-gray-50">
                    {['App', 'Best for', 'How you play', 'Free version'].map((h) => (
                      <th key={h} className="text-left p-4 text-sm font-bold text-gray-700 border-b border-gray-200">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {APPS.map((app) => (
                    <tr key={app.name} className={`border-b border-gray-100 last:border-0 ${app.ours ? 'bg-brand-muted' : ''}`}>
                      <td className="p-4 text-sm font-semibold text-gray-900 align-top whitespace-nowrap">
                        {app.name}
                        {app.ours && <span className="block text-sm font-semibold text-brand">Ours</span>}
                      </td>
                      <td className="p-4 text-sm text-gray-700 leading-relaxed align-top">{app.bestFor}</td>
                      <td className="p-4 text-sm text-gray-600 leading-relaxed align-top">{app.howYouPlay}</td>
                      <td className="p-4 text-sm text-gray-600 leading-relaxed align-top">{app.free}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 mt-8">
              <div className="bg-white rounded-3xl p-6 border-l-4 border-brand">
                <p className="text-lg text-gray-800 leading-relaxed">
                  <span className="font-semibold">Skip the screen-based apps</span> if you want to
                  train away from a screen, or while your body is busy. Every one of them needs you
                  to look at the phone and tap.
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 border-l-4 border-gray-300">
                <p className="text-lg text-gray-800 leading-relaxed">
                  <span className="font-semibold">Skip Stridemind</span> if you enjoy visual puzzles
                  or want to compare your scores with other people. Everything in it is spoken, and
                  you never need to look at the screen to play.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* The transfer problem */}
        <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              The criticism is about transfer, not about effort.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-5">
              Nobody disputes that practising a memory puzzle makes you better at that memory
              puzzle. That is real learning, and there is nothing wrong with enjoying it. The
              argument is about how far the improvement travels, which researchers call transfer.
              Gains tend to stay close to the trained task. Getting faster at matching shapes on a
              tablet does not reliably make you steadier crossing a road, because a quiet room and
              a touchscreen never rehearse the combination that real life demands, which is
              thinking while your body is busy.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              This is not a fringe complaint. It became a consumer-protection matter in January
              2016, when the US Federal Trade Commission announced a settlement with Lumos Labs,
              the maker of Lumosity, over advertising the agency said the company could not
              support. Lumos Labs paid $2 million and agreed to hold reliable scientific evidence
              before making future claims about mental health benefits. We mention it because it
              is the clearest public marker of where the burden of proof sits, and because the
              same burden applies to us.
            </p>
            <div className="bg-white rounded-3xl p-7 border-l-4 border-brand mt-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                The useful question to ask any training product, including this one, is not
                &ldquo;did the score go up?&rdquo; It is &ldquo;did anything outside the app get
                better, and how would we know?&rdquo;
              </p>
            </div>
          </div>
        </section>

        {/* What the evidence supports */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              What happens when the thinking and the moving happen together.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              If mental exercise helps and physical exercise helps, the interesting research
              question was never whether to combine them but how. Should you do your puzzles and
              your walk separately, or at the same time? Trials have now compared those
              arrangements directly, and doing both at once comes out ahead.
            </p>

            {/* Cazzolli first (2026-12-15): it is the review in HEALTHY older
                adults and the one every pitch cites, so the page and the pitches
                point at the same evidence. Gavelin mixes in people with
                cognitive impairment. */}
            <div className="space-y-5">
              <div className="bg-brand-muted rounded-3xl p-7 border-l-4 border-brand">
                <p className="text-lg text-gray-800 leading-relaxed mb-3 font-medium">
                  {CAZZOLLI_2026.finding}
                </p>
                <p className="text-base text-gray-600 leading-relaxed mb-3">{CAZZOLLI_2026.basis}</p>
                <p className="text-sm text-gray-500 italic">
                  {CAZZOLLI_2026.authors} {CAZZOLLI_2026.journal}, {CAZZOLLI_2026.year}.
                </p>
              </div>

              <div className="bg-brand-muted rounded-3xl p-7 border-l-4 border-brand">
                <p className="text-lg text-gray-800 leading-relaxed mb-3 font-medium">
                  {GAVELIN_2021.finding}
                </p>
                <p className="text-base text-gray-600 leading-relaxed mb-3">{GAVELIN_2021.basis}</p>
                <p className="text-sm text-gray-500 italic">
                  {GAVELIN_2021.authors} {GAVELIN_2021.journal}, {GAVELIN_2021.year}.
                </p>
              </div>

              <div className="bg-brand-muted rounded-3xl p-7 border-l-4 border-brand">
                <p className="text-lg text-gray-800 leading-relaxed mb-3 font-medium">
                  {VTIME_2016.finding}
                </p>
                <p className="text-base text-gray-600 leading-relaxed mb-3">{VTIME_2016.basis}</p>
                <p className="text-sm text-gray-500 italic">
                  {VTIME_2016.authors} {VTIME_2016.journal}, {VTIME_2016.year}.
                </p>
              </div>

              <div className="bg-brand-muted rounded-3xl p-7 border-l-4 border-brand">
                <p className="text-lg text-gray-800 leading-relaxed mb-3 font-medium">
                  {EGM_2025.finding}
                </p>
                <p className="text-base text-gray-600 leading-relaxed mb-3">{EGM_2025.basis}</p>
                <p className="text-sm text-gray-500 italic">
                  {EGM_2025.authors} {EGM_2025.journal}, {EGM_2025.year}.
                </p>
              </div>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed mt-8">
              Worth being precise about what that evidence covers. It is strongest for balance and
              mobility, which are physical outcomes measured with physical tests. It is real but
              smaller for general thinking skills. It is not evidence that any app prevents
              disease. The full picture, including where it runs out, is on our{' '}
              <Link href="/science" className="text-brand underline underline-offset-2 hover:text-brand-dark">
                science page
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Comparison */}
        <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-4 leading-tight">
              How Stridemind differs from seated brain training.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Apps like Lumosity, Elevate, and BrainHQ are screen-based products you use sitting
              down. Stridemind is built the other way round. The comparison below is about the two
              formats rather than about any one product&rsquo;s quality, which is not ours to
              judge.
            </p>

            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Seated training and Stridemind side by side">
              <table className="w-full border-collapse bg-white rounded-3xl overflow-hidden shadow-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-4 text-sm font-bold text-gray-500 uppercase tracking-wider border-b border-gray-200">
                      <span className="sr-only">What is compared</span>
                    </th>
                    <th className="text-left p-4 text-sm font-bold text-gray-700 border-b border-gray-200">
                      Seated, screen-based training
                    </th>
                    <th className="text-left p-4 text-sm font-bold text-brand border-b border-gray-200">
                      Stridemind
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.dimension} className="border-b border-gray-100 last:border-0">
                      <td className="p-4 text-sm font-semibold text-gray-900 align-top">
                        {row.dimension}
                      </td>
                      <td className="p-4 text-sm text-gray-600 leading-relaxed align-top">
                        {row.seated}
                      </td>
                      <td className="p-4 text-sm text-gray-700 leading-relaxed align-top">
                        {row.stridemind}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* What we do not claim */}
        <section className="bg-canvas py-20 px-6 border-b border-gray-100">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-6 leading-tight">
              What Stridemind does not claim.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Having just spent a page on the burden of proof, it would be poor form to skip our
              own. So, plainly:
            </p>
            <ul className="space-y-4">
              {[
                'Stridemind is a wellness app, not a medical device, and it does not diagnose, treat, or prevent any condition.',
                'It makes no claim about dementia, Alzheimer’s disease, or cognitive decline as a diagnosis.',
                'The research behind the method was conducted on dual-task training programmes in general, not on this app specifically. No trial has tested Stridemind itself.',
                'The evidence for improved balance and mobility is considerably stronger than the evidence for fewer falls, which rests on a smaller number of studies.',
                'If you have a diagnosed balance condition or have fallen recently, the right first step is your doctor or a physical therapist, not an app.',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-lg text-gray-700 leading-relaxed">
                  <span className="text-brand font-bold flex-shrink-0 pt-0.5" aria-hidden="true">
                    &middot;
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Q&A */}
        <section className="bg-brand-muted py-20 px-6 border-b border-brand-light">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-4xl text-gray-900 mb-10 leading-tight">
              Common questions
            </h2>
            <div className="space-y-4">
              {QA.map((item) => (
                <div
                  key={item.q}
                  className="bg-white rounded-3xl p-7 border border-brand-light shadow-sm"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{item.q}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6" style={{ backgroundColor: '#3D6B35' }}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-4xl sm:text-5xl text-white mb-5 leading-tight">
              Try it on a walk you were taking anyway.
            </h2>
            <p className="text-xl text-green-100 mb-9 leading-relaxed">
              Stridemind is free to download on iPhone and Android, Striddle is free every day, and
              the yearly plan starts with a 7-day free trial that you can cancel before it ends and pay nothing.
            </p>
            <StoreButtons buttonClassName="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-colors shadow-lg" />
          </div>
        </section>
      </div>
    </>
  );
}
