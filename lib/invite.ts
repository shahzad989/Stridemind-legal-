import { cache } from 'react';

// Reads an invite link for /with/<token> (2026-12-24, the "Together" feature;
// the plan is docs/together/README.md in the app repo).
//
// WHY these two values are written here: they are the app's PUBLIC address and
// public key, the same pair inside every copy of the app. They open nothing by
// themselves. The one function called here answers with a first name and
// nothing else, and only for a live link (migration 086, preview_invite).
// The environment variables exist so a test can point at a pretend server.
const SUPABASE_URL = process.env.INVITE_API_URL ?? 'https://pswbifbvfglfhtfxjkbf.supabase.co';
const PUBLIC_KEY =
  process.env.INVITE_API_KEY ??
  'sb_publishable_Ga9sVSmA7uMbWDz2LDgfyQ_inc8xlxZ';

export type Invite =
  | { state: 'live'; firstName: string; groupName: string | null }
  // Used, expired, switched off or mistyped. The server never says which.
  | { state: 'dead' }
  // We could not ask. WHY kept apart from 'dead': telling someone their good
  // link has stopped working would send them back to the sender for nothing.
  | { state: 'unknown' };

const TOKEN = /^[A-Za-z0-9_-]{24}$/;

// cache(): the page and its preview tags both need the answer, one request.
export const readInvite = cache(async (token: string): Promise<Invite> => {
  if (!TOKEN.test(token)) return { state: 'dead' };
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/preview_invite`, {
      method: 'POST',
      headers: { apikey: PUBLIC_KEY, Authorization: `Bearer ${PUBLIC_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_token: token }),
      // Never stored: a link switched off a minute ago must look switched off.
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return { state: 'unknown' };
    const data = await res.json();
    if (data === null) return { state: 'dead' };
    if (typeof data?.first_name !== 'string' || !data.first_name) return { state: 'unknown' };
    return {
      state: 'live',
      firstName: data.first_name.slice(0, 30),
      groupName: data.kind === 'group' && typeof data.group_name === 'string' ? data.group_name.slice(0, 30) : null,
    };
  } catch {
    return { state: 'unknown' };
  }
});
