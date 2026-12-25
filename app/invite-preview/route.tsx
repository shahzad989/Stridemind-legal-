import { ImageResponse } from 'next/og';
import { doorMat } from '@/lib/doorMat';

export const dynamic = 'force-static';

// The picture message apps show under an invite link. The same for every
// invite, with no name in it: this picture has a public address, and the name
// is already in the title beside it. WHY not the site's usual picture: that one
// speaks about studies, which is the wrong first thing to hear from a friend.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex' }}>
        <svg width="1200" height="630" viewBox="-108 40 606 318.15">
          {doorMat()}
        </svg>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
