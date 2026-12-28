// The day's mystery, as the page at /today talks to it. The server is
// web-mystery in the app's repo; the answer only comes back once somebody has it
// or has heard all five clues.

export const MYSTERY_SERVER = 'https://pswbifbvfglfhtfxjkbf.supabase.co/functions/v1/web-mystery';

export type Curtain = 'clay' | 'teal' | 'plum' | 'leaf' | 'blue' | 'brick' | 'pine';
type Spoken = { text: string; clip: string | null };
export type Mystery = { where: boolean; curtain: Curtain; clues: Spoken[]; lines: Record<string, Spoken> };
export type Ending = Spoken & { won: boolean; was: string; art: string };
export type Answer = { line?: string; say?: string; clip?: string | null; repeat?: boolean; again?: boolean; end?: Ending };

export type Talk = { who: 'walt' | 'you'; text: string; clue: number };
// What the browser keeps of a game, so a reload never costs anybody their one
// mystery.
export type Kept = { clue: number; talk: Talk[]; end: Ending | null };

async function ask<T>(body: Record<string, unknown>): Promise<T> {
  const r = await fetch(MYSTERY_SERVER, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(20_000) });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}
export const openMystery = (day: string) => ask<Mystery>({ action: 'open', day });
export const sayToWalt = (day: string, said: string, clue: number, tries: number) => ask<Answer>({ action: 'say', day, said, clue, tries, phone: visitor() });
export const giveUp = (day: string) => ask<Ending>({ action: 'end', day });

export function localDay(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// A private window may refuse storage, and the game goes on without it.
const read = (key: string): string | null => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string): void => { try { localStorage.setItem(key, value); } catch { /* not kept */ } };

// A made-up code, so one browser can't use up everyone's replies.
function visitor(): string {
  const was = read('striddle_visitor');
  if (was) return was;
  const id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
  write('striddle_visitor', id);
  return id;
}

const gameKey = (day: string) => `striddle_game_${day}`;
export function readGame(day: string): Kept | null {
  try {
    const k = JSON.parse(read(gameKey(day)) ?? 'null') as Kept | null;
    return k && k.clue >= 1 && k.clue <= 5 && Array.isArray(k.talk) ? k : null;
  } catch {
    return null;
  }
}
export function keepGame(day: string, game: Kept): void {
  write(gameKey(day), JSON.stringify(game));
  try {
    Object.keys(localStorage).filter((k) => k.startsWith('striddle_game_') && k !== gameKey(day)).forEach((k) => localStorage.removeItem(k));
  } catch { /* tidying can wait */ }
}

// "are you a robin" -> "Are you a robin?", as the app writes it.
export function asWritten(said: string): string {
  const s = said.trim();
  const mark = /[.?!…]$/.test(s) ? '' : /^(are|is|do|does|can|have|has|did|were|would|could|will|what|where|when|how|why|who)\b/i.test(s) ? '?' : '.';
  return s ? `${s.charAt(0).toUpperCase()}${s.slice(1)}${mark}` : s;
}

export function shareText(day: string, m: Mystery, end: Ending, clue: number): string {
  const [y, mo, d] = day.split('-').map(Number);
  const date = new Date(y, mo - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  const lights = [1, 2, 3, 4, 5].map((n) => (!end.won || n < clue ? '🟨' : n === clue ? '🟩' : '⬜')).join('');
  return [
    `Striddle, ${date}`, lights, `Walt’s first clue: “${m.clues[0].text}”`,
    `${end.won ? `I got it on clue ${clue}.` : 'He kept this one from me.'} ${m.where ? 'Where do you think he is?' : 'What do you think he is?'}`,
  ].join('\n');
}
