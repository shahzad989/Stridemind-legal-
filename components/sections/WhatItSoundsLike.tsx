'use client';

import { motion } from 'framer-motion';

// A minute-by-minute look at one real walk. An April version of this section
// (SessionWalkthrough, commit e7835a7) was removed the day it was added; the
// owner asked for it back on 2026-12-15, because nothing else on the homepage
// showed what a walk is like once you press play.
//
// WHY Hold the Story: the visitor can play it while reading. They meet Anna,
// get distracted by the trees, and are then asked about her, which shows what
// the app does faster than a description can.
//
// Every quoted line is word for word from the recording the app plays, and
// every time is when that line starts in it (script.md and the processed clips
// in the audio folder, guided/hold-the-story). The April version used invented
// lines; if the walk is ever recorded again, change these with it.
const STEPS: { time: string; title: string; body?: string; lines?: string[]; answers?: string[] }[] = [
  {
    time: '0:00',
    title: 'You press play and start walking',
    body: 'Your phone goes in your pocket, and it can stay there until the end.',
  },
  {
    time: '0:25',
    title: 'You hear a short story',
    lines: [
      'Here’s the first story. Anna caught the nine forty bus to the market. She bought three pears and a blue scarf, and then she met her brother Tom by the fountain.',
    ],
  },
  {
    time: '0:36',
    title: 'Your mind gets busy with something else',
    lines: ['Now, while you hold on to that, name as many kinds of trees as you can.'],
  },
  {
    time: '1:10',
    title: 'Then the questions come',
    lines: ['Stop there. What time was Anna’s bus?', 'What did she buy?', 'Who did she meet, and where?'],
    answers: ['It was the nine forty.', 'Three pears and a blue scarf.', 'Her brother Tom, by the fountain.'],
  },
  {
    time: '3:36',
    title: 'The stories get longer',
    lines: ['Walk for a few steps. The last story is the longest, so give it all your attention.'],
  },
  {
    time: '5:32',
    title: 'The walk ends on its own',
    lines: [
      'That was the last question. You held on to three stories while your mind was busy with other things. Well done.',
    ],
  },
];

export default function WhatItSoundsLike() {
  return (
    <section id="what-it-sounds-like" className="bg-canvas py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-14"
        >
          <span className="eyebrow">What a Session Sounds Like</span>
          <h2 className="font-display text-4xl sm:text-5xl text-gray-900 leading-tight mb-5">
            You can try a little of one right here.
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            These lines come word for word from a guided walk called Hold the Story. Read along,
            and see how much of the story you still have when the questions come.
          </p>
        </motion.div>

        <div className="relative">
          {/* The path down the left; the time pills sit on top of it. */}
          <div className="absolute left-8 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-line" aria-hidden="true" />
          <ol className="space-y-8">
            {STEPS.map(({ time, title, body, lines, answers }) => (
              <motion.li
                key={time}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative flex items-start gap-4 sm:gap-6"
              >
                <span
                  className={`w-16 flex-shrink-0 rounded-full py-1.5 text-center font-display text-base font-bold ${
                    lines ? 'bg-brand text-white' : 'bg-honey-soft text-honey-deep'
                  }`}
                >
                  {time}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 pt-1">{title}</h3>
                  {body && <p className="text-lg text-gray-600 leading-relaxed">{body}</p>}
                  {lines && (
                    <div className="card space-y-3 p-5 sm:p-6">
                      {lines.map((line) => (
                        <p key={line} className="text-lg text-gray-700 leading-relaxed">
                          &ldquo;{line}&rdquo;
                        </p>
                      ))}
                      {/* Closed at first so the reader gets to think, the way
                          the walk leaves five seconds after each question. */}
                      {answers && (
                        <details className="pt-1">
                          <summary className="cursor-pointer text-lg font-semibold text-brand underline underline-offset-4">
                            Check your answers
                          </summary>
                          <div className="mt-3 space-y-2">
                            {answers.map((answer) => (
                              <p key={answer} className="text-lg text-gray-700 leading-relaxed">
                                &ldquo;{answer}&rdquo;
                              </p>
                            ))}
                          </div>
                        </details>
                      )}
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Says Premium out loud so nobody downloads the app expecting this
            exact walk to be free. */}
        <p className="mt-12 text-center text-lg text-gray-600 leading-relaxed">
          Hold the Story takes about six minutes and is part of Premium. Other walks ask for something
          different, like finding the odd one out or following turns in your head.
        </p>
      </div>
    </section>
  );
}
