'use client';

// Talking to Walt in a browser, with the browser's own speech recognition.
//
// WHY nothing of ours records: the browser hands over words and never the sound,
// so there is no recording to promise anything about.
// WHY it can take itself away: the browsers inside Facebook and Instagram have
// it in name only, and a button that never works is worse than none.

import { useCallback, useEffect, useRef, useState } from 'react';

type Heard = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };
type Recognition = {
  lang: string; interimResults: boolean; maxAlternatives: number;
  onresult: ((e: Heard) => void) | null; onerror: ((e: { error: string }) => void) | null; onend: (() => void) | null;
  start(): void; stop(): void; abort(): void;
};
type Maker = new () => Recognition;

export function useSpeech(o: { onWords: (words: string) => void; onDone: (words: string) => void; onProblem: (problem: string) => void }) {
  const [able, setAble] = useState(false);
  const [listening, setListening] = useState(false);
  const now = useRef<Recognition | null>(null);
  const on = useRef(o);
  useEffect(() => { on.current = o; });
  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: Maker; webkitSpeechRecognition?: Maker };
    setAble(!!(w.SpeechRecognition ?? w.webkitSpeechRecognition));
    return () => now.current?.abort();
  }, []);

  const stop = useCallback(() => { const r = now.current; now.current = null; setListening(false); r?.abort(); }, []);

  const start = useCallback(() => {
    const w = window as unknown as { SpeechRecognition?: Maker; webkitSpeechRecognition?: Maker };
    const Make = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Make) return;
    const r = new Make();
    let words = '';
    let failed = '';
    // English whatever the browser is set to: the game is in English.
    r.lang = 'en-US';
    r.interimResults = true;
    r.maxAlternatives = 1;
    r.onresult = (e) => {
      words = Array.from(e.results, (x) => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim();
      if (now.current === r) on.current.onWords(words);
    };
    r.onerror = (e) => { failed = e.error; };
    r.onend = () => {
      if (now.current !== r) return;
      now.current = null;
      setListening(false);
      if (words) { on.current.onDone(words); return; }
      if (failed === 'not-allowed' || failed === 'service-not-allowed' || failed === 'audio-capture') {
        setAble(false);
        on.current.onProblem('This browser is not letting the page use the microphone. You can type to Walt instead.');
      } else if (failed === 'network' || failed === 'language-not-supported') {
        setAble(false);
        on.current.onProblem('This browser cannot turn speech into words right now. You can type to Walt instead.');
      } else {
        on.current.onProblem('Walt did not hear anything. You can try again, or type it.');
      }
    };
    now.current = r;
    try { r.start(); setListening(true); } catch { now.current = null; setAble(false); }
  }, []);

  return { able, listening, start, stop };
}
