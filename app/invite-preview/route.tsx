import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

// The picture message apps show under an invite link. The same for every
// invite, with no name in it: this picture has a public address, and the name
// is already in the title beside it. WHY not the site's usual picture: that one
// speaks about studies, which is the wrong first thing to hear from a friend.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex' }}>
        <svg width="1200" height="630" viewBox="0 0 390 204.75">
          <rect width="390" height="205" fill="#FBE6C4" />
          <circle cx="300" cy="46" r="22" fill="#F2B85A" />
          <path d="M0 92 C 90 52 190 98 390 62 L390 205 L0 205 Z" fill="#CFE0C8" />
          <path d="M0 122 C 120 96 250 130 390 104 L390 205 L0 205 Z" fill="#9CBF92" />
          <path d="M20 210 C 84 140 186 168 196 118 C 200 98 216 92 222 86 L230 86 C 226 96 214 104 212 120 C 206 176 120 172 76 210 Z" fill="#F1E4C8" />
          <path d="M370 210 C 310 150 222 168 212 120 L196 118 C 196 176 276 180 314 210 Z" fill="#F1E4C8" />
          <circle cx="100" cy="163" r="15" fill="#A8741A" />
          <circle cx="292" cy="163" r="15" fill="#2F7D78" />
        </svg>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
