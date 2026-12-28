'use client';

// Three true things in, a mystery to send out. The clues are shown before Walt
// records them: whoever makes it knows what would hurt, or is simply wrong.

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { sendGift, writeGift, type Draft } from '@/lib/mystery';

const WHY: Record<string, string> = {
  missing: 'Please fill in every line, so Walt has enough to work with.',
  unkind: 'Walt would rather not do this one, because it could hurt somebody. Three warm or funny things work best.',
  private: 'Please leave out addresses, phone numbers, email addresses, schools and workplaces, and then try again.',
  thin: 'Walt could not find enough true things to write about. A small habit or a story you both remember works well.',
  month: 'You have already made a mystery this month. You can make another one thirty days after the last.',
  person: 'You have used all of today’s tries. Please come back tomorrow.',
  today: 'Walt has made as many mysteries as he can today. Please come back tomorrow.',
  gone: 'This draft is no longer here. Please write it again.',
  failed: 'That did not work, and nothing was sent. Please try again in a moment.',
};
const TRUE = [
  { label: 'The first true thing', hint: 'It is a 1994 pickup and it still starts every morning.' },
  { label: 'The second true thing', hint: 'The passenger door only opens from the outside.' },
  { label: 'The third true thing', hint: 'He named it Gloria.' },
];
const box = 'mt-1 w-full rounded-2xl border-2 border-line bg-canvas px-4 py-3 font-sans text-lg placeholder:text-gray-500 focus:border-brand focus:outline-none';

export default function Maker() {
  const [step, setStep] = useState<'form' | 'read' | 'done'>('form');
  const [busy, setBusy] = useState('');
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [who, setWho] = useState('');
  const [facts, setFacts] = useState(['', '', '']);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [why, setWhy] = useState('');
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const top = useRef<HTMLDivElement | null>(null);
  useEffect(() => setCanShare('share' in navigator), []);
  useEffect(() => { if (step !== 'form') top.current?.scrollIntoView({ block: 'start' }); }, [step]);

  async function write() {
    setWhy('');
    setBusy('Walt is writing the clues. This takes about ten seconds.');
    const r = await writeGift({ to, from, who, facts });
    setBusy('');
    if ('no' in r) { setWhy(WHY[r.no] ?? WHY.failed); return; }
    setDraft(r);
    setStep('read');
  }
  async function record() {
    if (!draft) return;
    setWhy('');
    setBusy('Walt is recording the clues. This takes about fifteen seconds.');
    const r = await sendGift(draft.id);
    setBusy('');
    if ('no' in r) { setWhy(WHY[r.no] ?? WHY.failed); return; }
    setStep('done');
  }

  const link = draft ? `https://stridemind.app/for/${draft.id}` : '';
  const words = `${to.trim()}, I made you a mystery. Can you work out who or what Walt is?`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(`${words}\n${link}`);
      setCopied(true);
    } catch { setWhy('This browser could not copy it. You can press and hold the link above.'); }
  }

  return (
    <div ref={top} className="card scroll-mt-20 px-5 py-6 sm:px-8 sm:py-8">
      {step === 'form' && (
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); if (!busy) void write(); }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block font-display text-lg">Who is it for?<input required maxLength={30} value={to} onChange={(e) => setTo(e.target.value)} placeholder="Danny" autoComplete="off" className={box} /></label>
            <label className="block font-display text-lg">Who is it from?<input required maxLength={40} value={from} onChange={(e) => setFrom(e.target.value)} placeholder="your sister Kate" autoComplete="off" className={box} /></label>
          </div>
          <label className="mt-4 block font-display text-lg">Who or what is behind the curtain?<input required maxLength={60} value={who} onChange={(e) => setWho(e.target.value)} placeholder="Danny’s old truck, Gloria" autoComplete="off" className={box} /></label>
          {TRUE.map((t, i) => (
            <label key={t.label} className="mt-4 block font-display text-lg">{t.label}
              <textarea required minLength={4} maxLength={160} rows={2} value={facts[i]} onChange={(e) => setFacts((f) => f.map((x, j) => (j === i ? e.target.value : x)))} placeholder={t.hint} className={`${box} resize-none`} />
            </label>
          ))}
          <button type="submit" disabled={!!busy} className="btn btn-sage mt-6 w-full text-xl disabled:opacity-60">Write the clues</button>
        </form>
      )}

      {step === 'read' && draft && (
        <div>
          <h2 className="font-display text-2xl">Here are {to.trim()}’s five clues.</h2>
          <p className="mt-1 text-lg text-gray-600">Please read them before Walt records them. He is {draft.was}.</p>
          <ol className="mt-4 space-y-3">
            {draft.clues.map((c, i) => <li key={c} className="rounded-2xl bg-honey-soft px-4 py-3 text-lg leading-snug"><span className="block font-display text-sm text-honey-deep">Clue {i + 1}</span>{c}</li>)}
          </ol>
          <p className="mt-4 text-lg text-gray-600">When {to.trim()} gets it, he says: “{draft.won}”</p>
          <button type="button" disabled={!!busy} onClick={() => void record()} className="btn btn-sage mt-6 w-full text-xl disabled:opacity-60">Have Walt record them</button>
          <div className="mt-3 flex flex-wrap justify-center gap-x-6">
            <button type="button" disabled={!!busy} onClick={() => void write()} className="min-h-[44px] font-display text-lg text-brand underline-offset-4 hover:underline disabled:opacity-45">Write different clues</button>
            <button type="button" disabled={!!busy} onClick={() => { setWhy(''); setStep('form'); }} className="min-h-[44px] text-lg font-medium text-gray-600 underline-offset-4 hover:underline disabled:opacity-45">Change what I wrote</button>
          </div>
        </div>
      )}

      {step === 'done' && (
        <div className="text-center">
          <h2 className="font-display text-3xl">{to.trim()}’s mystery is ready.</h2>
          <p className="mt-2 text-lg text-gray-600">Nobody gets it until you send them this link. It works for sixty days.</p>
          <p className="mt-4 select-all break-all rounded-2xl bg-teal-soft px-4 py-3 text-lg">{link}</p>
          <div className="mt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            {canShare && <button type="button" onClick={() => { navigator.share({ text: words, url: link }).catch(() => {}); }} className="btn btn-sage w-full text-lg sm:w-auto sm:px-10">Send the link</button>}
            <button type="button" onClick={() => void copy()} className={`btn w-full text-lg sm:w-auto sm:px-10 ${canShare ? 'btn-cream' : 'btn-sage'}`}>{copied ? 'It is copied' : 'Copy the link'}</button>
          </div>
          <p className="mt-4 text-lg"><a href={link} className="text-brand underline underline-offset-4">Hear it yourself first</a></p>
        </div>
      )}

      <div role="status" aria-live="polite">
        {busy && <p className="mt-4 text-center text-lg text-gray-600">{busy}</p>}
        {why && !busy && <p className="mt-4 rounded-2xl bg-honey-soft px-4 py-3 text-lg text-gray-800">{why}</p>}
      </div>
    </div>
  );
}
