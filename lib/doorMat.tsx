// The picture on an invitation: the sender's walking shoes on the door mat, and
// a place beside them for yours (owner picked it, 2026-12-24).
//
// WHY functions that return drawing, and not components: the preview picture
// (app/invite-preview) is made by next/og, which draws plain SVG elements but
// not components inside an SVG.

const SOLE = 'M-2 -80 C24 -82 36 -56 34 -26 C32 0 26 14 28 38 C30 66 20 80 0 80 C-20 80 -28 66 -26 38 C-25 14 -32 0 -32 -28 C-32 -58 -22 -79 -2 -80Z';

const shoe = (key: string, at: string) => (
  <g key={key} transform={at}>
    <path d={SOLE} fill="#7A4A2B" opacity="0.28" transform="translate(5 8)" />
    <path d={SOLE} fill="#FFFDF8" />
    <path d="M-1 -73 C20 -74 29 -52 27 -26 C26 -2 20 14 22 38 C23 62 16 73 0 73 C-16 73 -22 62 -20 38 C-19 14 -26 -2 -26 -28 C-26 -54 -18 -72 -1 -73Z" fill="#E2A93A" />
    <path d="M-22 -46 C-10 -36 12 -36 24 -46" fill="none" stroke="#C38E26" strokeWidth="3" strokeLinecap="round" />
    <path d="M0 8 C15 8 16 22 16 40 C16 58 11 66 0 66 C-11 66 -15 58 -15 40 C-15 22 -13 8 0 8Z" fill="#C38E26" />
    <path d="M0 18 C9 18 10 28 10 41 C10 54 7 59 0 59 C-7 59 -9 54 -9 41 C-9 28 -8 18 0 18Z" fill="#3A2B22" />
    <path d="M-9 -30 C-9 -34 9 -34 9 -30 L9 8 C9 13 -9 13 -9 8Z" fill="#FFFDF8" opacity="0.55" />
    <path d="M-13 -24 L13 -18 M13 -24 L-13 -18 M-13 -10 L13 -4 M13 -10 L-13 -4" stroke="#FFFDF8" strokeWidth="4" strokeLinecap="round" />
  </g>
);

const place = (key: string, at: string) => (
  <path key={key} d={SOLE} transform={at} fill="#FFFDF8" fillOpacity="0.14" stroke="#FFFDF8" strokeWidth="3.5" strokeDasharray="9 8" strokeLinecap="round" />
);

const FRINGE = Array.from({ length: 32 }, (_, i) => `M${40 + i * 10} 70 v-11 M${40 + i * 10} 330 v11`).join(' ');

// Drawn on a 390 by 392 floor. Without `saved`, nobody's place is waiting (an
// invitation that has stopped working).
export function doorMat({ saved = true }: { saved?: boolean } = {}) {
  return [
    <path key="floor" d="M-400 -200 H800 V600 H-400Z" fill="#D9B48C" />,
    <path key="boards" d="M-400 0 H800 M-400 52 H800 M-400 104 H800 M-400 156 H800 M-400 208 H800 M-400 260 H800 M-400 312 H800 M-400 364 H800 M70 0 v52 M290 0 v52 M180 52 v52 M20 208 v52 M372 260 v52 M120 312 v52 M300 312 v52" fill="none" stroke="#B48D66" strokeWidth="2" />,
    <rect key="shade" x="32" y="74" width="326" height="262" rx="6" fill="#7A4A2B" opacity="0.25" />,
    <path key="fringe" d={FRINGE} stroke="#22605C" strokeWidth="4" strokeLinecap="round" />,
    <rect key="mat" x="30" y="68" width="330" height="262" rx="6" fill="#2F7D78" />,
    <rect key="border" x="42" y="80" width="306" height="238" rx="3" fill="none" stroke="#8FC1B8" strokeWidth="3" />,
    shoe('left', 'translate(92 184) rotate(-5) scale(-0.88 0.88)'),
    shoe('right', 'translate(154 182) rotate(4) scale(0.88 0.88)'),
    ...(saved ? [
      place('yours-left', 'translate(238 184) rotate(-5) scale(-0.88 0.88)'),
      place('yours-right', 'translate(300 182) rotate(4) scale(0.88 0.88)'),
    ] : []),
  ];
}
