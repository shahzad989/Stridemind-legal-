import { Cast, Biscuit } from './Cast';

// The homepage picture: June and Walt out on a path with Biscuit, in the app's
// colours. WHY headphones: people walking with Stridemind always wear them
// (owner, 2026-12-03). The line in the bubble is the one on the store art.
export default function HeroScene() {
  return (
    <svg
      viewBox="0 0 560 500"
      className="w-full h-auto rounded-[2rem] border border-line shadow-xl"
      role="img"
      aria-label="June and Walt walking a country path with headphones on, with their dog Biscuit, while a voice asks them to count back from 100 by sevens"
    >
      <rect width={560} height={500} fill="#E1F0EC" />
      <circle cx={462} cy={92} r={44} fill="#E2A93A" />
      <path d="M0 300 C90 220 190 232 280 288 C370 232 470 220 560 276 V500 H0 Z" fill="#9CC3A8" />
      <path d="M0 340 C120 290 240 306 340 346 C430 308 500 312 560 330 V500 H0 Z" fill="#6F9A5C" />
      <rect y={402} width={560} height={98} fill="#3D6B35" />
      <path d="M0 414 H560 V462 H0 Z" fill="#F4ECDA" />
      {[[34, 346], [524, 352]].map(([x, y]) => (
        <g key={x}>
          <rect x={x - 5} y={y} width={10} height={58} rx={4} fill="#7A5A2E" />
          <circle cx={x} cy={y - 14} r={32} fill="#2A4D24" />
        </g>
      ))}
      <g>
        <rect x={40} y={36} width={322} height={96} rx={26} fill="#FFFDF8" />
        <path d="M232 130 L262 164 L274 128 Z" fill="#FFFDF8" />
        <g fill="#2B2520" fontSize={23} fontWeight={700} style={{ fontFamily: 'var(--font-display)' }}>
          <text x={66} y={76}>Count back from 100</text>
          <text x={66} y={108}>by sevens.</text>
        </g>
      </g>
      <Cast kind="june" x={196} y={448} s={0.3} phase={1.2} headphones />
      <Cast kind="walt" x={330} y={448} s={0.31} phase={2.6} headphones />
      <Biscuit x={446} y={450} s={0.34} />
    </svg>
  );
}
