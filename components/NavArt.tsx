import { ResearchScene, StriddleScene, WalkingExercisesScene } from '@/components/art/Scenes';
import type { MenuId } from '@/components/navMenu';

// The picture beside each menu. WHY its own file: Nav.tsx loads it only when
// somebody reaches for a menu. The drawings are the heaviest thing in the header
// and the header is on every page, so nobody pays for them before they are seen.
// Three are the site's own drawings (components/art), never copies, so a change
// to one shows here too. The walking one has no other home since its page opened on
// a video instead (2026-12-29).

// A phone in a trouser pocket, talking. WHY a new drawing for this one: the
// homepage picture was the obvious choice, but there the menu opens right on top
// of it, and the same picture twice on one screen looks like a mistake. This is
// also the one thing about the app a newcomer doesn't expect: nobody holds it.
function PocketScene() {
  return (
    <svg viewBox="0 0 480 400" className="block h-auto w-full">
      <rect width={480} height={400} fill="#E1F0EC" />
      <circle cx={404} cy={300} r={120} fill="#FCEFD2" />
      {/* trousers, with the side seam and the far leg behind */}
      <path d="M196 150 H330 L352 400 H220 Z" fill="#1F2B40" />
      <path d="M60 150 H290 L300 400 H40 Z" fill="#2B3A55" />
      <path d="M276 176 L285 400" stroke="#4A5B7C" strokeWidth={3} strokeDasharray="9 7" fill="none" />
      {/* the phone, then the pocket in front of it */}
      <g transform="rotate(9 176 220)">
        <rect x={128} y={158} width={96} height={150} rx={16} fill="#2B2520" />
        <rect x={135} y={166} width={82} height={136} rx={10} fill="#3D6B35" />
        <rect x={160} y={171} width={32} height={7} rx={3.5} fill="#2B2520" />
      </g>
      <path d="M98 226 Q176 262 258 226 L254 344 Q176 372 104 344 Z" fill="#374A6B" />
      <path d="M98 226 Q176 262 258 226" stroke="#E2A93A" strokeWidth={4} strokeDasharray="10 7" fill="none" />
      <path d="M112 246 L116 334 Q176 356 242 334 L245 246" stroke="#E2A93A" strokeWidth={3} strokeDasharray="8 7" fill="none" opacity={0.75} />
      {/* the jacket, over the waistband */}
      <path d="M36 0 H336 L344 150 Q190 178 30 150 Z" fill="#2F7D78" />
      <path d="M31 136 Q190 164 343 136 L344 150 Q190 178 30 150 Z" fill="#22605C" />
      <path d="M258 0 L264 152" stroke="#22605C" strokeWidth={4} />
      {/* what it is saying */}
      <path d="M262 206 L226 214 L272 232 Z" fill="#FFFDF8" />
      <rect x={250} y={164} width={214} height={92} rx={24} fill="#FFFDF8" />
      <g fill="#2B2520" fontSize={22} fontWeight={700} style={{ fontFamily: 'var(--font-display)' }}>
        <text x={272} y={203}>Name a fruit for</text>
        <text x={272} y={232}>every letter.</text>
      </g>
    </svg>
  );
}

const ART: Record<MenuId, () => React.ReactNode> = {
  play: StriddleScene,
  exercises: WalkingExercisesScene,
  learn: ResearchScene,
  app: PocketScene,
};

export default function NavArt({ id }: { id: MenuId }) {
  const Scene = ART[id];
  return <Scene />;
}
