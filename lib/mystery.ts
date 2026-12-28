// Mysteries, as the website talks to them: the day's (/today, web-mystery in the
// app's repo) and the ones people make for each other (/for/..., mystery-gift).
// The answer only comes back once somebody has it or has heard all five clues.

const SERVER = 'https://pswbifbvfglfhtfxjkbf.supabase.co/functions/v1';
// Which mystery is being played: a day, or a present's sixteen letters.
export type Which = { day: string } | { id: string };

export type Curtain = 'clay' | 'teal' | 'plum' | 'leaf' | 'blue' | 'brick' | 'pine';
type Spoken = { text: string; clip: string | null };
export type Mystery = { to?: string; from?: string; where: boolean; curtain: Curtain; clues: Spoken[]; lines: Record<string, Spoken> };
export type Ending = Spoken & { won: boolean; was: string; art: string };
export type Answer = { line?: string; say?: string; clip?: string | null; repeat?: boolean; again?: boolean; end?: Ending };

export type Talk = { who: 'walt' | 'you'; text: string; clue: number };
// What the browser keeps of a game, so a reload never costs anybody their one
// mystery.
export type Kept = { clue: number; talk: Talk[]; end: Ending | null };

async function post(to: 'web-mystery' | 'mystery-gift', body: Record<string, unknown>, wait = 20_000): Promise<Response> {
  return fetch(`${SERVER}/${to}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(wait) });
}
async function ask<T>(which: Which, body: Record<string, unknown>): Promise<T> {
  const r = await post('id' in which ? 'mystery-gift' : 'web-mystery', { ...which, ...body });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}
export const openMystery = (w: Which) => ask<Mystery>(w, { action: 'open' });
export const sayToWalt = (w: Which, said: string, clue: number, tries: number) => ask<Answer>(w, { action: 'say', said, clue, tries, phone: visitor() });
export const giveUp = (w: Which) => ask<Ending>(w, { action: 'end' });
export const reportGift = (id: string) => ask<unknown>({ id }, { action: 'report' });

// Making a present. `no` is why there isn't one, in a word the page knows.
export type Draft = { id: string; was: string; clues: string[]; won: string };
export type Refused = { no: string };
async function make<T>(body: Record<string, unknown>): Promise<T | Refused> {
  try {
    // Longer than a turn: writing takes ten seconds or so, and recording too.
    return await (await post('mystery-gift', { ...body, phone: visitor() }, 90_000)).json();
  } catch {
    return { no: 'failed' };
  }
}
export const writeGift = (a: { to: string; from: string; who: string; facts: string[] }) => make<Draft>({ action: 'write', ...a });
export const sendGift = (id: string) => make<{ id: string }>({ action: 'send', id });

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

const gameKey = (w: Which) => ('id' in w ? `striddle_gift_${w.id}` : `striddle_game_${w.day}`);
export function readGame(w: Which): Kept | null {
  try {
    const k = JSON.parse(read(gameKey(w)) ?? 'null') as Kept | null;
    return k && k.clue >= 1 && k.clue <= 5 && Array.isArray(k.talk) ? k : null;
  } catch {
    return null;
  }
}
export function keepGame(w: Which, game: Kept): void {
  write(gameKey(w), JSON.stringify(game));
  if ('id' in w) return;
  try {
    Object.keys(localStorage).filter((k) => k.startsWith('striddle_game_') && k !== gameKey(w)).forEach((k) => localStorage.removeItem(k));
  } catch { /* tidying can wait */ }
}

// "are you a robin" -> "Are you a robin?", as the app writes it.
export function asWritten(said: string): string {
  const s = said.trim();
  const mark = /[.?!…]$/.test(s) ? '' : /^(are|is|do|does|can|have|has|did|were|would|could|will|what|where|when|how|why|who)\b/i.test(s) ? '?' : '.';
  return s ? `${s.charAt(0).toUpperCase()}${s.slice(1)}${mark}` : s;
}

export function shareText(w: Which, m: Mystery, end: Ending, clue: number): string {
  const lights = [1, 2, 3, 4, 5].map((n) => (!end.won || n < clue ? '🟨' : n === clue ? '🟩' : '⬜')).join('');
  // Back to whoever made it, who knows the answer already.
  if ('id' in w) return [end.won ? `I got your mystery on clue ${clue}.` : 'Your mystery was too good for me.', lights].join('\n');
  const [y, mo, d] = w.day.split('-').map(Number);
  const date = new Date(y, mo - 1, d).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  return [
    `Striddle, ${date}`, lights, `Walt’s first clue: “${m.clues[0].text}”`,
    `${end.won ? `I got it on clue ${clue}.` : 'He kept this one from me.'} ${m.where ? 'Where do you think he is?' : 'What do you think he is?'}`,
  ].join('\n');
}
