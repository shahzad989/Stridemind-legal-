'use client';

// The day's mystery, played on the page. The rules are the app's: one turn after
// each clue, five clues, and then the curtain opens either way.
//
// WHY it waits for you after a clue, when the app moves on by itself: people
// type here, and nobody should lose a clue to a slow keyboard.
// WHY everything Walt says is also written: many people open a link with the
// sound off, on a bus or beside somebody asleep.

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Stage, { type Mode } from '@/components/mystery/Stage';
import StoreButtons from '@/components/StoreButtons';
import {
  asWritten, giveUp, keepGame, localDay, openMystery, readGame, reportGift, sayToWalt, shareText, type Ending, type Mystery, type Talk, type Which,
} from '@/lib/mystery';
import { useSpeech } from '@/lib/useSpeech';

type Phase = 'loading' | 'failed' | 'door' | 'playing' | 'over';

// Counts only: never what somebody said, and never who Walt is.
const count = (name: string, more: Record<string, string | number> = {}) => (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.('event', name, more);

// `gift` is a mystery somebody made for one person; without it, the day's.
export default function Game({ gift }: { gift?: string }) {
  const [phase, setPhase] = useState<Phase>('loading');
  const [which, setWhich] = useState<Which | null>(null);
  const [report, setReport] = useState<'no' | 'asked' | 'done' | 'failed'>('no');
  const [m, setM] = useState<Mystery | null>(null);
  const [clue, setClue] = useState(0);
  const [mode, setMode] = useState<Mode>('idle');
  const [talk, setTalk] = useState<Talk[]>([]);
  const [end, setEnd] = useState<Ending | null>(null);
  const [text, setText] = useState('');
  const [note, setNote] = useState('');
  const [sound, setSound] = useState(true);
  const [copied, setCopied] = useState(false);

  const audio = useRef<HTMLAudioElement | null>(null);
  // Goes up whenever the game moves on, so whatever was still playing or being
  // asked for stops counting.
  const run = useRef(0);
  const tries = useRef(1);
  const soundOn = useRef(true);
  const cut = useRef<(() => void) | null>(null);
  const field = useRef<HTMLInputElement | null>(null);

  const load = useCallback(async () => {
    setPhase('loading');
    const w: Which = gift ? { id: gift } : { day: localDay() };
    try {
      const got = await openMystery(w);
      const kept = readGame(w);
      setWhich(w); setM(got);
      if (kept) { setClue(kept.clue); setTalk(kept.talk); setEnd(kept.end); }
      setPhase(kept?.end ? 'over' : 'door');
    } catch {
      setPhase('failed');
    }
  }, [gift]);
  useEffect(() => {
    void load();
    return () => { run.current += 1; audio.current?.pause(); };
  }, [load]);
  useEffect(() => { if (which && clue > 0) keepGame(which, { clue, talk, end }); }, [which, clue, talk, end]);

  // Plays Walt saying something, or waits as long as it takes to read it.
  // WHY one player for all of it: phones only let a page make a sound from a
  // press, and that leave belongs to the player that was pressed for.
  function speak(words: string, clip: string | null): Promise<void> {
    return new Promise((done) => {
      const a = audio.current;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const finish = () => { clearTimeout(timer); if (a) { a.onended = null; a.onerror = null; } cut.current = null; done(); };
      const readIt = () => { clearTimeout(timer); timer = setTimeout(finish, 900 + words.length * 45); };
      cut.current = () => { a?.pause(); finish(); };
      if (!a || !clip || !soundOn.current) { readIt(); return; }
      a.onended = finish;
      a.onerror = readIt;
      a.src = clip;
      a.play().catch(readIt);
      // A stalled download must not hold the game up.
      timer = setTimeout(finish, 6000 + words.length * 130);
    });
  }
  const hush = () => { cut.current?.(); };

  async function playClue(n: number, opening = false): Promise<void> {
    if (!m) return;
    const mine = ++run.current;
    hush();
    tries.current = 1;
    setNote('');
    if (opening) {
      setMode('speak');
      await speak(m.lines.hello.text, m.lines.hello.clip);
      if (mine !== run.current) return;
    }
    const c = m.clues[n - 1];
    setClue(n);
    setMode('speak');
    setTalk((t) => (t.some((x) => x.who === 'walt' && x.clue === n && x.text === c.text) ? t : [...t, { who: 'walt', text: c.text, clue: n }]));
    await speak(c.text, c.clip);
    if (mine !== run.current) return;
    if (opening) await speak(m.lines.prompt.text, m.lines.prompt.clip);
    if (mine === run.current) setMode('turn');
  }

  function start() {
    if (!audio.current) audio.current = new Audio();
    count('mystery_web_started', { from_clue: clue || 1, kind: gift ? 'gift' : 'day' });
    setPhase('playing');
    void playClue(clue || 1, clue === 0);
  }

  async function finish(e: Ending) {
    const mine = ++run.current;
    hush();
    speech.stop();
    setEnd(e);
    setMode('idle');
    setPhase('over');
    count('mystery_web_finished', { clue: e.won ? clue : 0, kind: gift ? 'gift' : 'day' });
    if (mine === run.current) await speak(e.text, e.clip);
  }

  async function next() {
    if (mode === 'think' || !which) return;
    speech.stop();
    setText('');
    if (clue < 5) { void playClue(clue + 1); return; }
    const mine = ++run.current;
    hush();
    setMode('think');
    try {
      const e = await giveUp(which);
      if (mine === run.current) await finish(e);
    } catch {
      if (mine === run.current) { setMode('turn'); setNote('Walt could not be reached. Please try again in a moment.'); }
    }
  }

  async function send(words: string) {
    const said = words.trim();
    if (!m || !which || !said || mode === 'think' || phase !== 'playing') return;
    const mine = ++run.current;
    const n = clue;
    hush();
    setNote('');
    setText('');
    setMode('think');
    const before = talk;
    setTalk([...before, { who: 'you', text: asWritten(said), clue: n }]);
    try {
      const r = await sayToWalt(which, said, n, tries.current);
      if (mine !== run.current) return;
      if (r.repeat) { setTalk(before); void playClue(n); return; }
      const line = r.line ? m.lines[r.line] : r.say ? { text: r.say, clip: r.clip ?? null } : null;
      if (!line) { if (r.end) await finish(r.end); return; }
      setTalk((t) => [...t, { who: 'walt', text: line.text, clue: n }]);
      setMode('speak');
      await speak(line.text, line.clip);
      if (mine !== run.current) return;
      if (r.end) { await finish(r.end); return; }
      if (r.again) { tries.current += 1; setMode('turn'); return; }
      void playClue(n + 1);
    } catch {
      if (mine !== run.current) return;
      // Their words go back where they were, so nothing has to be typed twice.
      setTalk(before);
      setText(said);
      setMode('turn');
      setNote('Walt could not be reached. Please try again in a moment.');
    }
  }

  const speech = useSpeech({
    onWords: setText,
    onDone: (w) => { void send(w); },
    onProblem: (p) => { setNote(p); setMode('turn'); },
  });
  function listen() {
    if (speech.listening) { speech.stop(); setMode('turn'); return; }
    // Walt stops talking first, or the microphone would hear him.
    run.current += 1;
    hush();
    setNote(''); setText(''); setMode('listen');
    speech.start();
  }

  function flipSound() {
    soundOn.current = !soundOn.current;
    setSound(soundOn.current);
    if (!soundOn.current) hush();
  }

  async function share() {
    if (!m || !end || !which) return;
    const words = shareText(which, m, end, clue);
    const url = gift ? undefined : 'https://stridemind.app/today';
    count('mystery_web_shared');
    if (navigator.share && /android|iphone|ipad/i.test(navigator.userAgent)) {
      await navigator.share({ text: words, ...(url ? { url } : {}) }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url ? `${words}\n${url}` : words);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch { setNote('This browser could not copy it.'); }
  }

  const curtain = m?.curtain ?? 'clay';
  const wh = m?.where ? 'where' : 'what';
  const here = talk.filter((t) => t.clue === clue);
  const heard = [1, 2, 3, 4, 5].filter((n) => n < clue && talk.some((t) => t.clue === n)).reverse();

  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_18px_50px_-30px_rgba(122,90,46,0.6)]">
        <Stage curtain={curtain} lit={phase === 'over' || phase === 'playing' || phase === 'door' ? clue : 0} mode={phase === 'playing' ? mode : 'idle'} suitcase={m?.where} open={phase === 'over'} art={end?.art} name={end?.was} />
        <div className="px-5 pb-6 pt-5 sm:px-8">
          {phase === 'loading' && <p className="py-10 text-center text-lg text-gray-600" role="status">Walt is getting ready behind the curtain.</p>}

          {phase === 'failed' && (
            <div className="py-4 text-center">
              <p className="font-display text-2xl">{gift ? 'This mystery could not be opened.' : 'Today’s mystery could not be loaded.'}</p>
              <p className="mt-2 text-lg text-gray-600">{gift ? 'A mystery made for somebody is kept for sixty days, and this one may be gone. If the link is newer than that, please check your connection and try again.' : 'Please check your connection and try again.'}</p>
              <button type="button" onClick={() => void load()} className="btn btn-sage mt-5 text-lg">Try again</button>
            </div>
          )}

          {phase === 'door' && m && (
            <div className="text-center">
              {gift && <p className="mb-1 text-lg text-gray-600">{m.to}, this is from {m.from}.</p>}
              <p className="font-display text-2xl">{gift ? 'Walt is pretending to be somebody or something you know.' : m.where ? 'Walt has gone somewhere today.' : 'Walt is something new today.'}</p>
              <p className="mt-2 text-base leading-relaxed text-gray-600 min-[380px]:text-lg">He gives you five clues, from hard to easy. After each one you can make a guess or ask him a question, until you work out {wh} he is.</p>
              <button type="button" onClick={start} className="btn btn-sage mt-5 w-full text-xl sm:w-auto sm:px-12">{clue > 0 ? `Carry on from clue ${clue}` : 'Hear the first clue'}</button>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">Turn your sound on to hear Walt. His replies are made by AI, and what you type or say is sent to write them. <a href="/privacy-policy" className="underline underline-offset-2">Read how that works.</a></p>
            </div>
          )}

          {phase === 'playing' && m && (
            <>
              <div aria-live="polite">
                {clue === 0 ? <p className="py-4 text-center font-display text-2xl">{m.lines.hello.text}</p> : (
                  <>
                    <p className="font-display text-honey-deep">Clue {clue}</p>
                    <p className="mt-1 font-display text-[23px] leading-snug sm:text-2xl">{m.clues[clue - 1].text}</p>
                    <Exchanges talk={here.slice(1)} />
                  </>
                )}
                {mode === 'think' && <p className="mt-3 text-gray-600">Walt is thinking.</p>}
              </div>
              {clue > 0 && (
                <>
                  <form className="mt-5 flex gap-2" onSubmit={(e: FormEvent) => { e.preventDefault(); void send(text); }}>
                    <label htmlFor="say" className="sr-only">Make a guess, or ask Walt a question</label>
                    <input
                      id="say" ref={field} value={text} onChange={(e) => setText(e.target.value)} maxLength={160} autoComplete="off" enterKeyHint="send"
                      placeholder={speech.listening ? 'Walt is listening.' : 'Guess, or ask a question'} readOnly={speech.listening}
                      className="h-14 min-w-0 flex-1 rounded-2xl border-2 border-line bg-canvas px-4 text-lg placeholder:text-gray-500 focus:border-brand focus:outline-none"
                    />
                    {speech.able && !text.trim() || speech.listening ? (
                      <button type="button" onClick={listen} aria-label={speech.listening ? 'Stop listening' : 'Talk to Walt'} className={`grid h-14 w-14 flex-none place-items-center rounded-2xl text-white ${speech.listening ? 'bg-terracotta' : 'bg-teal hover:bg-teal-deep'}`}>
                        <Mic />
                      </button>
                    ) : (
                      <button type="submit" disabled={!text.trim() || mode === 'think'} className="h-14 flex-none rounded-2xl bg-brand px-5 font-display text-lg text-white hover:bg-brand-dark disabled:opacity-45">Ask</button>
                    )}
                  </form>
                  {note && <p role="status" className="mt-3 rounded-2xl bg-honey-soft px-4 py-3 text-gray-800">{note}</p>}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
                    <button type="button" onClick={() => void next()} disabled={mode === 'think'} className="min-h-[44px] font-display text-lg text-brand underline-offset-4 hover:underline disabled:opacity-45">{clue < 5 ? 'Next clue' : `Tell me ${wh} he is`}</button>
                    <button type="button" onClick={() => void playClue(clue)} disabled={mode === 'think'} className="min-h-[44px] text-lg font-medium text-gray-600 underline-offset-4 hover:underline disabled:opacity-45">Hear it again</button>
                    <button type="button" onClick={flipSound} aria-pressed={!sound} className="min-h-[44px] text-lg font-medium text-gray-600 underline-offset-4 hover:underline">{sound ? 'Turn the sound off' : 'Turn the sound on'}</button>
                  </div>
                </>
              )}
            </>
          )}

          {phase === 'over' && m && end && (
            <div className="text-center" aria-live="polite">
              <p className="font-display text-3xl">{end.won ? `You got it on clue ${clue}.` : 'Walt kept this one.'}</p>
              <p className="mt-1 text-xl text-gray-700">Walt was {end.was}.</p>
              <p className="mt-3 text-lg leading-relaxed text-gray-600">“{end.text}”</p>
              <button type="button" onClick={() => void share()} className="btn btn-sage mt-5 w-full text-lg sm:w-auto sm:px-10">{gift ? 'Tell them how you did' : 'Share your result'}</button>
              <p role="status" className="mt-2 min-h-[24px] text-gray-600">{copied ? 'It is copied, and ready to paste.' : note || (gift ? '' : 'It never gives the answer away.')}</p>
            </div>
          )}
        </div>
      </div>

      {phase === 'over' && (
        <div className="card mt-6 px-6 py-7 text-center sm:px-8">
          {/* WHY the day's card names games to play now (2026-12-30): people finish wanting another go, and "a new mystery
              every morning" gave them nothing to do until tomorrow. Both games named here are free in the app. */}
          <h2 className="font-display text-2xl">{gift ? 'There is a new mystery for everyone every morning.' : 'There is more to play in the app right now.'}</h2>
          <p className="mx-auto mt-2 max-w-md text-lg leading-relaxed text-gray-600">{gift
            ? 'In the free Stridemind app you talk to Walt out loud, and he answers in his own voice. You can play it on a walk with your phone in your pocket, or from your chair.'
            : 'The free Stridemind app has Walt’s Time Machine and five practice questions a day, and a new mystery arrives every morning. You answer out loud, on a walk with your phone in your pocket or from your chair.'}</p>
          <StoreButtons buttonClassName="btn btn-sage w-full sm:w-auto !px-5" className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row" />
          <div className="mt-6 border-t border-line pt-5 text-lg">
            {gift && <p className="mb-2"><Link href="/today" className="font-display text-brand underline-offset-4 hover:underline">Play today’s mystery</Link></p>}
            <p><Link href="/make-a-mystery" className="font-display text-brand underline-offset-4 hover:underline">Make a mystery for someone you love</Link></p>
          </div>
        </div>
      )}

      {(phase === 'over' ? [1, 2, 3, 4, 5] : heard).length > 0 && m && phase !== 'loading' && phase !== 'door' && (
        <section className="mt-8 px-1">
          <h2 className="font-display text-xl">{phase === 'over' ? 'All five clues' : 'What you have heard so far'}</h2>
          <ol className="mt-3 space-y-3">
            {(phase === 'over' ? [1, 2, 3, 4, 5] : heard).map((n) => (
              <li key={n} className="card px-5 py-4">
                <p className="font-display text-sm text-honey-deep">Clue {n}</p>
                <p className="mt-0.5 text-lg leading-snug">{m.clues[n - 1].text}</p>
                <Exchanges talk={talk.filter((t) => t.clue === n).slice(1)} />
              </li>
            ))}
          </ol>
        </section>
      )}

      {gift && phase !== 'loading' && phase !== 'failed' && (
        <div className="mt-8 text-center text-gray-600">
          {report === 'no' && <button type="button" onClick={() => setReport('asked')} className="min-h-[44px] underline underline-offset-4">Something is wrong with this mystery</button>}
          {(report === 'asked' || report === 'failed') && (
            <div className="card px-5 py-5">
              <p className="text-lg">{report === 'failed' ? 'That did not go through. Please try again.' : 'If it is unkind or should not have been made, you can stop it. Nobody will be able to open the link again, and we will read what was written.'}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-1">
                <button type="button" onClick={() => { reportGift(gift).then(() => { run.current += 1; hush(); setMode('idle'); setReport('done'); }, () => setReport('failed')); }} className="min-h-[44px] font-display text-terracotta underline-offset-4 hover:underline">Stop this mystery</button>
                <button type="button" onClick={() => setReport('no')} className="min-h-[44px] font-medium underline-offset-4 hover:underline">Keep it</button>
              </div>
            </div>
          )}
          {report === 'done' && <p role="status" className="text-lg">It has been stopped, and we have been told. Thank you.</p>}
        </div>
      )}
    </div>
  );
}

function Exchanges({ talk }: { talk: Talk[] }) {
  if (talk.length === 0) return null;
  return (
    <div className="mt-3 space-y-2">
      {talk.map((t, i) => (
        <p key={i} className={`w-fit max-w-[88%] rounded-2xl px-4 py-2 text-lg leading-snug ${t.who === 'you' ? 'ml-auto bg-teal-soft' : 'bg-honey-soft'}`}>
          <span className="sr-only">{t.who === 'you' ? 'You: ' : 'Walt: '}</span>{t.text}
        </p>
      ))}
    </div>
  );
}

const Mic = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" stroke="none" /><path d="M5.500 11v.5a6.500 6.500 0 0 0 13 0V11M12 18v3" />
  </svg>
);
