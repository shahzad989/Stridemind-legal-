// Hand-drawn pictures for the content pages' heroes and the blog posts.
//
// WHY (owner, 2026-12-03): the content pages opened on centred text only. The
// first round of drawings fixed that with ONE hills-and-path landscape reused
// everywhere, and the owner rejected it: "the pictures are basically the same...
// they should be different and relevant". So every picture here is its own
// scene, built from what that page is about, with its own setting and viewpoint:
// a games table seen from above, a kitchen counter, the screen against everyday
// life, the test room, a kitchen-table talk, a desk at night, a walkway in a gait
// lab, and one scene per blog post. Rule for new ones: if two pictures could be
// swapped without anyone noticing, redraw one.
//
// People: Walt and June from the app (./Cast.tsx), with Biscuit where a dog
// fits, switched between pictures, headphones on when they are out walking or
// doing a session (owner, same day: "redo the actual man... to be walt or june
// switch it up. with headphones in if its appropriate"). Never frail, never with
// a cane, never grey haired ("dont give him grey hair").
//
// WHY SVG, NOT PHOTOS OR AI IMAGES: no licensing, a few kilobytes, sharp on any
// screen, and stock photos of smiling seniors are the "wellness app" look this
// audience distrusts. One palette (honey, sage, teal, cream, brand green), flat
// shapes, no outlines.
//
// Motion: only floating cards drift (art-float in globals.css), and not at all
// under prefers-reduced-motion.

import type { ReactNode } from 'react';
import { Biscuit, BiscuitLying, Cast } from './Cast';

export const ART = {
  cream: '#FBF5E9',
  sun: '#F2B544',
  sunHalo: '#FBE3AE',
  hillMid: '#BFD9AE',
  hillNear: '#9CC48A',
  path: '#EFE1C3',
  forest: '#166534',
  sage: '#7FB069',
  trunk: '#8A6A4B',
  skin: '#E6B793',
  skinShade: '#D29F7B',
  hairBrown: '#5A3E2B',
  hairBlack: '#2E2622',
  hairAuburn: '#8A4B2E',
  navy: '#2B3A55',
  navyDark: '#1F2B40',
  shoe: '#3A3A3A',
  teal: '#2F7F7A',
  tealDark: '#22605C',
  honey: '#E0A53A',
  honeyDark: '#BF8726',
  card: '#FFFFFF',
  ink: '#1F2937',
  inkSoft: '#6B7280',
  wall: '#F6EEDF',
  floor: '#D9C3A0',
  wood: '#C9A27A',
  woodDark: '#A67F58',
  counterTop: '#EDE6DA',
} as const;

const TEXT_FONT = 'var(--font-sans), system-ui, sans-serif';

// ---------- small things ----------

const limb = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function Tree({ x, y, s = 1, color = ART.sage }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-3} y={-34} width={6} height={34} rx={3} fill={ART.trunk} />
      <circle cx={0} cy={-46} r={20} fill={color} />
      <circle cx={-11} cy={-36} r={13} fill={color} />
      <circle cx={11} cy={-37} r={13} fill={color} />
    </g>
  );
}

/** A pair of shoe prints seen from above, toes pointing right. */
function Prints({ x, y, color = ART.forest, opacity = 0.55, gap = 28 }: { x: number; y: number; color?: string; opacity?: number; gap?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity} fill={color}>
      <ellipse cx={6} cy={-gap / 2} rx={10} ry={6.5} />
      <ellipse cx={-10} cy={-gap / 2} rx={6} ry={5} />
      <ellipse cx={46} cy={gap / 2} rx={10} ry={6.5} />
      <ellipse cx={30} cy={gap / 2} rx={6} ry={5} />
    </g>
  );
}

function Mug({ x, y, color = ART.card, steam = true }: { x: number; y: number; color?: string; steam?: boolean }) {
  // (x, y) = bottom centre of the mug, side view
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M9 -17 a7 7 0 0 1 0 12" stroke={color} strokeWidth={4} fill="none" />
      <rect x={-11} y={-24} width={22} height={24} rx={5} fill={color} />
      {steam && (
        <path d="M-4 -30 c-4 -5 4 -8 0 -14 M5 -30 c-4 -5 4 -8 0 -14" stroke={ART.inkSoft} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.4} />
      )}
    </g>
  );
}

function Shoe({ x, y, color = ART.teal }: { x: number; y: number; color?: string }) {
  // walking shoe, side view, (x, y) = heel on the floor
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 V-18 C0 -24 8 -26 14 -22 L24 -14 C34 -10 46 -10 50 -4 V0 Z" fill={color} />
      <rect x={-1} y={-4} width={53} height={6} rx={3} fill={ART.card} />
      <path d="M16 -18 l6 -4 M20 -14 l6 -4" stroke={ART.card} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

/** A leafy plant in a pot, (x, y) = the middle of the pot's foot. */
function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {([[-52, 0.85], [52, 0.85], [-25, 1], [25, 1], [0, 1.1]] as const).map(([turn, size], i) => (
        <path key={turn} d="M0 0 C-10 -14 -8 -32 0 -42 C8 -32 10 -14 0 0 Z" fill={i < 2 ? '#2F6B3C' : i < 4 ? '#4C8A4A' : ART.sage} transform={`translate(0 -22) rotate(${turn}) scale(${size})`} />
      ))}
      <path d="M-14 -26 H14 L11 0 H-11 Z" fill={ART.honey} />
      <rect x={-16} y={-29} width={32} height={7} rx={3} fill={ART.honeyDark} />
    </g>
  );
}

/** Card with a soft shadow; content drawn inside in local coordinates. */
function Card({
  x,
  y,
  w,
  h,
  rotate = 0,
  float,
  fill = ART.card,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  float?: number;
  fill?: string;
  children?: ReactNode;
}) {
  const body = (
    <>
      <rect x={2} y={5} width={w} height={h} rx={12} fill="#000" opacity={0.08} />
      <rect width={w} height={h} rx={12} fill={fill} />
      {children}
    </>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      {float === undefined ? body : <g className="art-float" style={{ animationDelay: `${float}s` }}>{body}</g>}
    </g>
  );
}

function Label({ x, y, size = 15, weight = 600, color = ART.ink, anchor = 'start', children }: {
  x: number;
  y: number;
  size?: number;
  weight?: number;
  color?: string;
  anchor?: 'start' | 'middle' | 'end';
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor} style={{ fontFamily: TEXT_FONT }}>
      {children}
    </text>
  );
}

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 480 400" role="img" aria-label={title} className="w-full h-auto rounded-[2rem] shadow-xl shadow-green-900/10">
      <title>{title}</title>
      {children}
    </svg>
  );
}

// ---------- page scenes ----------

/** Brain games: the games on a kitchen table, seen from above. */
export function BrainGamesScene() {
  return (
    <Frame title="A kitchen table seen from above with the games laid out: a market list on a notepad, letter tiles, a countdown card, coins for making change, a mug of coffee and a pair of headphones">
      <rect width={480} height={400} fill="#E2B97F" />
      {[58, 140, 222, 304, 372].map((gy, i) => (
        <path key={gy} d={`M0 ${gy} C160 ${gy + (i % 2 ? 8 : -8)} 320 ${gy + (i % 2 ? -6 : 6)} 480 ${gy}`} stroke="#CFA265" strokeWidth={3} fill="none" opacity={0.6} />
      ))}
      {/* notepad */}
      <g transform="translate(36 44) rotate(-7)">
        <rect x={3} y={6} width={170} height={200} rx={6} fill="#000" opacity={0.1} />
        <rect width={170} height={200} rx={6} fill="#FFFDF6" />
        <rect width={170} height={20} rx={6} fill={ART.teal} />
        <line x1={30} y1={20} x2={30} y2={200} stroke="#F2A7A7" strokeWidth={2} />
        <Label x={40} y={48} size={14} color={ART.inkSoft}>Market list</Label>
        <Label x={40} y={82} size={18}>Apples</Label>
        <Label x={40} y={112} size={18}>Bread</Label>
        <Label x={40} y={142} size={18}>Cheese</Label>
        <Label x={40} y={172} size={18} color="#B8B3AA">Eggs…</Label>
        <path d="M128 74 l5 5 l10 -11 M128 104 l5 5 l10 -11" stroke={ART.forest} strokeWidth={3} {...limb} />
      </g>
      {/* letter tiles */}
      {(
        [
          ['W', 238, 40, 6],
          ['O', 294, 54, -5],
          ['R', 350, 38, 8],
          ['D', 300, 112, -10],
        ] as const
      ).map(([ch, tx, ty, rot]) => (
        <Card key={ch} x={tx} y={ty} w={48} h={48} rotate={rot} fill="#F8EBCB">
          <Label x={24} y={33} size={24} weight={700} anchor="middle" color={ART.ink}>{ch}</Label>
        </Card>
      ))}
      {/* pencil */}
      <g transform="translate(452 54) rotate(108)">
        <rect x={0} y={-6} width={92} height={12} fill={ART.honey} />
        <rect x={-12} y={-6} width={12} height={12} rx={3} fill="#E89A9A" />
        <path d="M92 -6 L110 0 L92 6 Z" fill="#F3D9B1" />
        <path d="M104 -2 L110 0 L104 2 Z" fill={ART.ink} />
      </g>
      {/* countdown card */}
      <Card x={252} y={182} w={162} h={58} rotate={3} float={0.8}>
        <Label x={81} y={38} size={21} weight={700} anchor="middle" color={ART.teal}>100 · 97 · 94</Label>
      </Card>
      {/* coins */}
      {(
        [
          [92, 318, '#E9C46A'],
          [128, 342, '#CFD4DA'],
          [70, 356, '#CFD4DA'],
        ] as const
      ).map(([cx, cy, c]) => (
        <g key={cx}>
          <circle cx={cx + 2} cy={cy + 3} r={19} fill="#000" opacity={0.1} />
          <circle cx={cx} cy={cy} r={19} fill={c} />
          <circle cx={cx} cy={cy} r={13} fill="none" stroke="#fff" strokeWidth={2} opacity={0.5} />
        </g>
      ))}
      {/* headphones */}
      <g transform="translate(262 330)">
        <path d="M-56 4 A56 56 0 0 1 56 4" stroke={ART.navy} strokeWidth={10} fill="none" strokeLinecap="round" />
        <ellipse cx={-56} cy={16} rx={15} ry={21} fill={ART.navyDark} />
        <ellipse cx={56} cy={16} rx={15} ry={21} fill={ART.navyDark} />
      </g>
      {/* mug from above */}
      <g transform="translate(424 330)">
        <rect x={30} y={-9} width={22} height={18} rx={8} fill="#F4F1EA" />
        <circle r={38} fill="#000" opacity={0.08} cx={2} cy={4} />
        <circle r={38} fill="#F4F1EA" />
        <circle r={29} fill="#6B4226" />
        <ellipse cx={-9} cy={-10} rx={9} ry={5} fill="#8A5A38" />
      </g>
    </Frame>
  );
}

/** Balance: one-leg stand at the kitchen counter, counting down in sevens. */
export function BalanceScene() {
  return (
    <Frame title="A woman with headphones on standing on one leg in a sunny kitchen, both hands resting on the counter, counting down in sevens">
      <rect width={480} height={400} fill={ART.wall} />
      <rect x={56} y={58} width={150} height={128} rx={10} fill="#EEF5E6" />
      <circle cx={160} cy={104} r={22} fill={ART.sun} />
      <path d="M56 160 Q110 132 206 150 V186 H56 Z" fill={ART.hillMid} />
      <rect x={56} y={58} width={150} height={128} rx={10} fill="none" stroke={ART.card} strokeWidth={8} />
      <path d="M131 58 V186 M56 122 H206" stroke={ART.card} strokeWidth={6} />
      <rect x={44} y={186} width={174} height={10} rx={4} fill={ART.counterTop} />
      <rect y={340} width={480} height={60} fill={ART.floor} />
      <rect x={266} y={248} width={214} height={92} fill={ART.wood} />
      <rect x={258} y={238} width={230} height={14} rx={4} fill={ART.counterTop} />
      <path d="M318 276 H362 M414 276 H458" stroke={ART.trunk} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      <Plant x={440} y={238} />
      <Cast kind="june" pose="oneLeg" headphones x={222} y={340} s={0.225} />
      <Card x={40} y={220} w={120} h={56} rotate={-4} float={0.5}>
        <Label x={60} y={36} size={19} weight={700} anchor="middle" color={ART.teal}>93 · 86 · 79</Label>
      </Card>
    </Frame>
  );
}

/** Brain training apps: the score on the screen against the things of everyday life. */
export function TransferScene() {
  return (
    <Frame title="Two halves: on the left a phone showing a game score, on the right everyday life, a shopping basket, house keys and a calendar, with a dotted bridge and a question mark between them">
      <rect width={240} height={400} fill={ART.navy} />
      <rect x={240} width={240} height={400} fill={ART.cream} />
      <Label x={120} y={42} size={14} anchor="middle" color="#AFC0DA">On the screen</Label>
      <Label x={360} y={42} size={14} anchor="middle" color={ART.inkSoft}>In everyday life</Label>
      {/* phone */}
      <g transform="translate(52 74)">
        <rect width={136} height={252} rx={24} fill={ART.navyDark} />
        <rect x={9} y={12} width={118} height={228} rx={16} fill="#3D5275" />
        <Label x={68} y={48} size={13} anchor="middle" color="#AFC0DA">Level 12</Label>
        <Label x={68} y={80} size={27} anchor="middle" color={ART.card} weight={700}>9,840</Label>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={22 + c * 32} y={100 + r * 32} width={26} height={26} rx={7} fill={(r + c) % 3 === 0 ? ART.honey : (r + c) % 3 === 1 ? ART.teal : '#5A6E8F'} />
          )),
        )}
        <rect x={34} y={208} width={68} height={10} rx={5} fill="#5A6E8F" />
      </g>
      {/* basket */}
      <g transform="translate(372 196)">
        <path d="M-40 -34 C-40 -80 40 -80 40 -34" stroke={ART.honeyDark} strokeWidth={6} fill="none" />
        <ellipse cx={-14} cy={-40} rx={22} ry={13} fill="#D9A15B" />
        <circle cx={14} cy={-38} r={12} fill="#D9534F" />
        <circle cx={30} cy={-42} r={11} fill={ART.sage} />
        <path d="M-52 -36 H52 L42 10 H-42 Z" fill={ART.honey} />
        <path d="M-46 -20 H46 M-44 -4 H44" stroke={ART.honeyDark} strokeWidth={3} />
      </g>
      {/* keys */}
      <g transform="translate(296 290) rotate(-20)">
        <circle r={14} fill="none" stroke={ART.inkSoft} strokeWidth={4} />
        <rect x={10} y={-4} width={44} height={9} rx={4} fill="#C9B26B" />
        <path d="M44 5 v8 M50 5 v6" stroke="#C9B26B" strokeWidth={4} />
        <rect x={-6} y={10} width={9} height={40} rx={4} fill={ART.inkSoft} />
      </g>
      {/* calendar */}
      <g transform="translate(382 252) rotate(5)">
        <rect x={2} y={4} width={76} height={80} rx={8} fill="#000" opacity={0.08} />
        <rect width={76} height={80} rx={8} fill={ART.card} />
        <rect width={76} height={20} rx={8} fill={ART.teal} />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={9 + c * 16} y={30 + r * 16} width={10} height={10} rx={2} fill={r === 1 && c === 2 ? ART.forest : '#E5E7EB'} />))}
      </g>
      {/* does it carry over? */}
      <path d="M176 150 C214 92 268 92 312 128" stroke={ART.honey} strokeWidth={4} strokeDasharray="2 10" fill="none" strokeLinecap="round" />
      <Card x={218} y={74} w={46} h={46} rotate={6} float={1}>
        <Label x={23} y={33} size={27} weight={700} anchor="middle" color={ART.forest}>?</Label>
      </Card>
    </Frame>
  );
}

/** Fall risk: the Timed Up and Go laid out in a room, someone walking the line. */
export function FallRiskScene() {
  return (
    <Frame title="The Timed Up and Go test in a room: a chair, a man walking along a ten-foot line toward a turning cone, and a stopwatch">
      <rect width={480} height={400} fill={ART.wall} />
      <rect y={300} width={480} height={100} fill={ART.floor} />
      <g transform="translate(36 300)">
        <rect x={0} y={-150} width={14} height={150} rx={4} fill={ART.trunk} />
        <rect x={72} y={-64} width={12} height={64} rx={4} fill={ART.trunk} />
        <rect x={0} y={-150} width={14} height={90} rx={6} fill={ART.honeyDark} />
        <rect x={4} y={-74} width={82} height={14} rx={6} fill={ART.honey} />
        {/* the arm and the post that holds it up, or it hangs in the air */}
        <rect x={64} y={-98} width={10} height={30} rx={3} fill={ART.trunk} />
        <rect x={0} y={-104} width={82} height={10} rx={5} fill={ART.trunk} />
      </g>
      <path d="M134 342 H408" stroke={ART.card} strokeWidth={4} strokeDasharray="10 10" strokeLinecap="round" />
      <Prints x={156} y={342} opacity={0.4} />
      <Cast kind="walt" x={272} y={344} s={0.185} />
      <path d="M420 346 L436 300 L452 346 Z" fill={ART.honey} />
      <rect x={426} y={318} width={20} height={7} fill={ART.card} />
      <rect x={412} y={344} width={48} height={7} rx={3} fill={ART.honeyDark} />
      <Label x={272} y={384} size={14} anchor="middle" color={ART.inkSoft}>about 10 feet</Label>
      <g transform="translate(380 112)">
        <g className="art-float" style={{ animationDelay: '0.6s' }}>
          <rect x={-9} y={-72} width={18} height={14} rx={4} fill={ART.teal} />
          <circle r={60} fill="#000" opacity={0.06} cx={3} cy={6} />
          <circle r={60} fill={ART.teal} />
          <circle r={49} fill={ART.card} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={0} y1={-42} x2={0} y2={i % 3 === 0 ? -34 : -38} stroke={ART.inkSoft} strokeWidth={i % 3 === 0 ? 3 : 2} strokeLinecap="round" transform={`rotate(${i * 30})`} />
          ))}
          <line x1={0} y1={0} x2={20} y2={-26} stroke={ART.honeyDark} strokeWidth={4} strokeLinecap="round" />
          <circle r={5} fill={ART.ink} />
        </g>
      </g>
    </Frame>
  );
}

/** For families: a talk over tea at the kitchen table, Biscuit underneath, walking shoes waiting by the wall. */
export function FamilyScene() {
  return (
    <Frame title="Two people talking over cups of tea at the kitchen table in the evening, their dog lying under the table, a pair of headphones between them and walking shoes waiting by the wall">
      <rect width={480} height={400} fill="#F3E6D3" />
      <rect y={340} width={480} height={60} fill={ART.floor} />
      {/* evening window */}
      <rect x={366} y={40} width={96} height={108} rx={8} fill="#F5C9A0" />
      <circle cx={414} cy={118} r={20} fill="#EE9A4A" />
      <path d="M366 126 Q410 108 462 122 V148 H366 Z" fill="#C7CF9F" />
      <rect x={366} y={40} width={96} height={108} rx={8} fill="none" stroke={ART.card} strokeWidth={7} />
      <path d="M414 40 V148" stroke={ART.card} strokeWidth={5} />
      {/* hanging lamp */}
      <line x1={240} y1={0} x2={240} y2={76} stroke={ART.ink} strokeWidth={3} />
      <circle cx={240} cy={108} r={70} fill="#FCE9B8" opacity={0.45} />
      <path d="M212 102 L222 76 H258 L268 102 Z" fill={ART.honey} />
      {/* chair backs and seats behind them */}
      <rect x={88} y={214} width={11} height={126} rx={4} fill={ART.woodDark} />
      <rect x={88} y={290} width={58} height={9} rx={4} fill={ART.woodDark} />
      <rect x={381} y={214} width={11} height={126} rx={4} fill={ART.woodDark} />
      <rect x={334} y={290} width={58} height={9} rx={4} fill={ART.woodDark} />
      <Cast kind="june" pose="sit" holding="cup" x={112} y={340} s={0.24} />
      <Cast kind="walt" pose="sit" holding="cup" flip x={368} y={340} s={0.24} smile={0.9} />
      <BiscuitLying x={234} y={338} s={0.16} />
      {/* the table in front of their knees */}
      <rect x={150} y={262} width={180} height={12} rx={5} fill={ART.woodDark} />
      <rect x={162} y={274} width={10} height={66} fill={ART.woodDark} />
      <rect x={308} y={274} width={10} height={66} fill={ART.woodDark} />
      <path d="M228 262 A12 12 0 0 1 252 262" stroke={ART.navy} strokeWidth={4} fill="none" />
      <ellipse cx={228} cy={259} rx={4} ry={5} fill={ART.navyDark} />
      <ellipse cx={252} cy={259} rx={4} ry={5} fill={ART.navyDark} />
      <Shoe x={398} y={352} color={ART.tealDark} />
      <Shoe x={414} y={362} />
    </Frame>
  );
}

/** About: one person's desk at night, papers, a lamp and the app taking shape. */
export function StoryScene() {
  return (
    <Frame title="A desk at night under a lamp: a stack of research journals, notes pinned to the wall, a mug, and a laptop showing the first screen of the app">
      <rect width={480} height={400} fill="#26344D" />
      <rect x={320} y={50} width={128} height={118} rx={8} fill="#18233A" />
      <circle cx={400} cy={92} r={16} fill="#F4EBD0" />
      <circle cx={407} cy={87} r={14} fill="#18233A" />
      {[[340, 70], [362, 132], [428, 140], [346, 112], [432, 64]].map(([sx, sy]) => (
        <circle key={`${sx}${sy}`} cx={sx} cy={sy} r={2} fill="#F4EBD0" />
      ))}
      <rect x={320} y={50} width={128} height={118} rx={8} fill="none" stroke="#3A4A66" strokeWidth={6} />
      {/* notes on the wall */}
      <Card x={40} y={60} w={58} h={58} rotate={-5} fill="#F5D98B">
        <path d="M10 20 H46 M10 32 H40 M10 44 H34" stroke={ART.honeyDark} strokeWidth={3} strokeLinecap="round" />
      </Card>
      <Card x={110} y={84} w={58} h={58} rotate={4} fill="#CFE3C2">
        <path d="M10 20 H46 M10 32 H44 M10 44 H30" stroke={ART.forest} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      </Card>
      {/* lamp light, then the desk */}
      <path d="M146 194 L182 178 L330 292 H96 Z" fill="#FCE9B8" opacity={0.2} />
      <rect x={0} y={292} width={480} height={108} fill="#5C4431" />
      <rect x={0} y={284} width={480} height={14} fill={ART.trunk} />
      <ellipse cx={74} cy={285} rx={26} ry={6} fill={ART.ink} />
      <path d="M74 284 L104 204 L148 168" stroke={ART.ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* shade, opening toward the desk */}
      <g transform="translate(160 178) rotate(-28)">
        <path d="M-14 -16 H14 L26 12 H-26 Z" fill={ART.honey} />
      </g>
      {/* laptop with the app's walk ring */}
      <rect x={188} y={194} width={128} height={86} rx={8} fill={ART.navyDark} />
      <rect x={195} y={201} width={114} height={72} rx={4} fill="#FBF6EC" />
      <circle cx={252} cy={237} r={22} fill="none" stroke="#EADFCB" strokeWidth={5} />
      <circle cx={252} cy={237} r={22} fill="none" stroke="#3D6B35" strokeWidth={5} strokeDasharray="138" strokeDashoffset="50" strokeLinecap="round" transform="rotate(-90 252 237)" />
      <path d="M176 280 H328 L320 290 H184 Z" fill="#3A4A66" />
      {/* journals */}
      <rect x={350} y={262} width={100} height={22} rx={3} fill={ART.teal} />
      <rect x={358} y={242} width={88} height={20} rx={3} fill={ART.honey} />
      <rect x={346} y={224} width={96} height={18} rx={3} fill={ART.sage} />
      <rect x={366} y={204} width={84} height={20} rx={3} fill="#E9E2D2" />
      <Mug x={150} y={286} color="#DDEBD3" />
    </Frame>
  );
}

/** Science: a walkway in a gait lab, footsteps measured while the mind counts. */
export function ResearchScene() {
  return (
    <Frame title="A measured walkway seen from above with footsteps along it, a thought bubble counting down in sevens, and a small chart: walking studied while thinking">
      <rect width={480} height={400} fill="#1E3346" />
      <rect x={24} y={244} width={432} height={104} rx={12} fill="#2F4F66" />
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={i} x1={44 + i * 28} y1={244} x2={44 + i * 28} y2={i % 5 === 0 ? 262 : 254} stroke="#7FA3BD" strokeWidth={2} />
      ))}
      {[60, 160, 260, 360].map((px, i) => (
        <Prints key={px} x={px} y={300} color="#8FC27E" opacity={0.9 - i * 0.15} gap={34} />
      ))}
      <Label x={240} y={378} size={13} anchor="middle" color="#7FA3BD">each step, measured</Label>
      <Card x={40} y={64} w={196} h={68} float={0}>
        <Label x={98} y={44} size={24} weight={700} anchor="middle" color={ART.teal}>100 · 93 · 86</Label>
      </Card>
      <circle cx={96} cy={160} r={10} fill={ART.card} />
      <circle cx={84} cy={188} r={6} fill={ART.card} />
      <Card x={290} y={48} w={154} h={142} rotate={4} float={1.2}>
        <path d="M22 116 H136 M22 116 V24" stroke={ART.inkSoft} strokeWidth={2} opacity={0.6} />
        {[0, 1, 2, 3].map((b) => (
          <rect key={b} x={34 + b * 26} y={110 - (b + 1) * 18} width={16} height={(b + 1) * 18} rx={3} fill={b === 3 ? ART.forest : ART.sage} />
        ))}
      </Card>
    </Frame>
  );
}

// ---------- blog banners: one scene per post ----------

function AudiobookBanner() {
  // the audiobook pauses for a short task, then carries on
  const bars = Array.from({ length: 64 }, (_, i) => 18 + Math.round(Math.abs(Math.sin(i * 1.7) * 38 + Math.sin(i * 0.6) * 22)));
  return (
    <>
      <rect width={1200} height={300} fill={ART.cream} />
      <g transform="translate(150 140)">
        <path d="M-74 20 A74 74 0 0 1 74 20" stroke={ART.navy} strokeWidth={16} fill="none" strokeLinecap="round" />
        <rect x={-96} y={6} width={40} height={74} rx={18} fill={ART.teal} />
        <rect x={56} y={6} width={40} height={74} rx={18} fill={ART.teal} />
      </g>
      {bars.map((h, i) => {
        const bx = 300 + i * 12;
        if ((bx > 560 && bx < 820) || bx > 960) return null;
        return <rect key={i} x={bx} y={150 - h / 2} width={6} height={h} rx={3} fill={ART.hillMid} />;
      })}
      <Card x={580} y={108} w={220} h={84} float={0.5}>
        <Label x={110} y={36} size={14} anchor="middle" color={ART.inkSoft}>The story pauses</Label>
        <Label x={110} y={64} size={20} weight={700} anchor="middle" color={ART.teal}>Name three rivers.</Label>
      </Card>
      <g transform="translate(1080 170)">
        {/* the cover, seen under the pages: white pages alone vanished on the cream */}
        <path d="M-98 38 L-91 -46 Q-90 -52 -84 -52 L84 -52 Q90 -52 91 -46 L98 38 C58 34 24 38 0 50 C-24 38 -58 34 -98 38 Z" fill={ART.teal} />
        <path d="M-90 30 L-84 -50 C-50 -58 -20 -54 0 -40 L0 40 C-24 28 -56 26 -90 30 Z" fill={ART.card} />
        <path d="M90 30 L84 -50 C50 -58 20 -54 0 -40 L0 40 C24 28 56 26 90 30 Z" fill="#F4EEE1" />
        <path d="M-70 -26 C-48 -32 -26 -30 -12 -22 M-70 -8 C-48 -14 -26 -12 -12 -4 M12 -22 C26 -30 48 -32 70 -26 M12 -4 C26 -12 48 -14 70 -8" stroke="#BFB094" strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    </>
  );
}

function StreetBanner() {
  // why falls happen: stepping toward a crossing while a phone rings
  return (
    <>
      <rect width={1200} height={300} fill="#EAF3F6" />
      <rect x={0} y={60} width={150} height={170} fill="#D9E4E8" />
      <rect x={170} y={100} width={120} height={130} fill="#CFDDE2" />
      {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={22 + c * 60} y={86 + r * 46} width={34} height={28} rx={3} fill="#F4F8FA" />))}
      <Tree x={380} y={226} s={1.1} />
      <rect y={226} width={760} height={74} fill="#D9D4CA" />
      <rect x={740} y={222} width={24} height={78} fill="#C3BDB1" />
      <rect x={764} y={236} width={436} height={64} fill="#5C6470" />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={800 + i * 62} y={252} width={36} height={40} fill="#F4F4F2" opacity={0.9} />)}
      <rect x={720} y={70} width={8} height={160} fill={ART.ink} />
      <rect x={700} y={60} width={48} height={60} rx={8} fill={ART.ink} />
      <circle cx={724} cy={90} r={14} fill="#F08A4B" />
      <Cast kind="walt" holding="phone" x={636} y={276} s={0.19} />
      <Card x={474} y={38} w={150} h={76} rotate={-4} float={0.3}>
        <rect x={20} y={16} width={26} height={44} rx={6} fill={ART.navy} />
        <path d="M54 22 q8 16 0 32 M64 16 q12 22 0 44" stroke={ART.honey} strokeWidth={3} fill="none" strokeLinecap="round" />
        <Label x={86} y={46} size={18} weight={700} color={ART.ink}>Ring!</Label>
      </Card>
      <path d="M300 268 l10 -6 l2 10 Z M520 286 l9 -7 l3 10 Z" fill={ART.honeyDark} opacity={0.6} />
    </>
  );
}

function FridgeBanner() {
  // helping a parent: a walk planned together, on the fridge door
  return (
    <>
      <rect width={1200} height={300} fill="#F3E6D3" />
      <rect y={270} width={1200} height={30} fill={ART.floor} />
      <rect x={300} y={-20} width={280} height={290} rx={18} fill="#FAFAF7" />
      <rect x={300} y={120} width={280} height={4} fill="#E4E2DC" />
      <rect x={548} y={30} width={10} height={70} rx={5} fill="#D4D1C9" />
      <rect x={548} y={150} width={10} height={70} rx={5} fill="#D4D1C9" />
      <Card x={330} y={34} w={190} h={74} rotate={-3} fill="#FFF7DC">
        <circle cx={95} cy={4} r={7} fill="#D9534F" />
        <Label x={95} y={36} size={17} weight={700} anchor="middle" color={ART.ink}>Walk together</Label>
        <Label x={95} y={58} size={14} anchor="middle" color={ART.inkSoft}>Tuesday, 10 am</Label>
      </Card>
      <Card x={348} y={146} w={88} h={100} rotate={5}>
        <rect x={8} y={8} width={72} height={64} rx={4} fill="#DDEBD3" />
        <circle cx={58} cy={26} r={8} fill={ART.sun} />
        <path d="M8 60 Q40 40 80 56 V72 H8 Z" fill={ART.hillNear} />
        <circle cx={44} cy={4} r={6} fill={ART.teal} />
      </Card>
      <Card x={462} y={160} w={76} h={60} rotate={-6} fill="#CFE3C2">
        <path d="M14 22 H62 M14 34 H54 M14 46 H40" stroke={ART.forest} strokeWidth={3} strokeLinecap="round" opacity={0.6} />
      </Card>
      <g transform="translate(700 56)">
        <rect x={3} y={5} width={170} height={170} rx={10} fill="#000" opacity={0.07} />
        <rect width={170} height={170} rx={10} fill={ART.card} />
        <rect width={170} height={36} rx={10} fill={ART.teal} />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3, 4, 5, 6].map((c) => (
            <rect key={`${r}${c}`} x={12 + c * 22} y={50 + r * 28} width={14} height={14} rx={3} fill={(r === 1 && c === 1) || (r === 2 && c === 4) ? ART.forest : '#E5E7EB'} />
          )),
        )}
      </g>
      <Shoe x={960} y={272} />
      <Shoe x={1010} y={276} color={ART.honey} />
      <Plant x={140} y={274} s={1.7} />
    </>
  );
}

function BalanceAloneBanner() {
  // balance practised standing still indoors, versus balance needed on a walk
  return (
    <>
      <rect width={600} height={300} fill={ART.wall} />
      <rect y={262} width={600} height={38} fill={ART.floor} />
      <rect x={340} y={186} width={260} height={76} fill={ART.wood} />
      <rect x={332} y={176} width={268} height={14} rx={4} fill={ART.counterTop} />
      <Cast kind="walt" pose="oneLeg" x={300} y={262} s={0.19} />
      <rect x={600} width={600} height={300} fill="#EEF5E6" />
      <path d="M600 200 Q760 160 920 190 T1200 180 V300 H600 Z" fill={ART.hillMid} />
      <path d="M600 262 C760 246 960 258 1200 250 V300 H600 Z" fill={ART.path} />
      <Tree x={1110} y={210} s={1.1} />
      <Cast kind="june" headphones x={850} y={280} s={0.19} phase={2.2} />
      <Biscuit x={952} y={280} s={0.15} />
      <Card x={920} y={40} w={150} h={58} float={0.4}>
        <Label x={75} y={38} size={21} weight={700} anchor="middle" color={ART.teal}>93 · 86</Label>
      </Card>
      <circle cx={912} cy={112} r={8} fill={ART.card} />
      <circle cx={898} cy={130} r={5} fill={ART.card} />
      <rect x={596} width={8} height={300} fill={ART.card} />
    </>
  );
}

function DualTaskBanner() {
  // two lanes, thinking and stepping, joining in one walker
  return (
    <>
      <rect width={1200} height={300} fill={ART.cream} />
      {(
        [
          ['apples', 120, 48],
          ['bread', 300, 66],
          ['cheese', 470, 44],
        ] as const
      ).map(([w, cx, cy], i) => (
        <Card key={w} x={cx} y={cy} w={130} h={50} rotate={i % 2 ? 3 : -3} float={i * 0.7}>
          <Label x={65} y={33} size={19} weight={700} anchor="middle" color={ART.teal}>{w}</Label>
        </Card>
      ))}
      {[120, 240, 360, 480, 600].map((px, i) => (
        <Prints key={px} x={px} y={232} opacity={0.3 + i * 0.1} gap={30} />
      ))}
      <path d="M640 92 C760 92 800 120 850 150" stroke={ART.teal} strokeWidth={3} strokeDasharray="2 10" fill="none" strokeLinecap="round" />
      <path d="M700 232 C780 232 810 210 850 190" stroke={ART.forest} strokeWidth={3} strokeDasharray="2 10" fill="none" strokeLinecap="round" />
      <Cast kind="walt" headphones x={926} y={286} s={0.2} />
      <Tree x={1110} y={250} s={1.2} />
    </>
  );
}

function OffScreenBanner() {
  // the phone left face down on a bench, footprints heading off on a walk
  return (
    <>
      <rect width={1200} height={300} fill="#E9F2EC" />
      <path d="M0 210 Q300 180 600 205 T1200 196 V300 H0 Z" fill={ART.hillMid} />
      <Tree x={60} y={214} s={1.3} />
      <Tree x={1000} y={206} s={1.2} />
      <Tree x={1120} y={214} s={1.45} color={ART.hillNear} />
      <rect x={430} y={60} width={8} height={170} fill={ART.ink} />
      <path d="M418 60 H450 L444 44 H424 Z" fill={ART.ink} />
      <circle cx={434} cy={70} r={8} fill={ART.sunHalo} />
      <rect x={130} y={196} width={230} height={14} rx={5} fill={ART.woodDark} />
      <rect x={130} y={150} width={230} height={12} rx={5} fill={ART.woodDark} />
      <rect x={130} y={168} width={230} height={12} rx={5} fill={ART.woodDark} />
      <rect x={146} y={210} width={10} height={44} fill={ART.ink} />
      <rect x={334} y={210} width={10} height={44} fill={ART.ink} />
      <rect x={220} y={188} width={60} height={10} rx={4} fill={ART.navyDark} />
      {[420, 530, 640, 750].map((px, i) => (
        <Prints key={px} x={px} y={262} opacity={0.25 + i * 0.1} gap={20} />
      ))}
      <Cast kind="june" headphones x={870} y={272} s={0.19} />
      <Biscuit x={972} y={272} s={0.15} phase={2.4} />
    </>
  );
}

const POST_BANNERS: Record<string, { title: string; Scene: () => React.JSX.Element }> = {
  'why-not-just-an-audiobook': {
    title: 'Headphones and an open book, with the audiobook paused for a short spoken task: name three rivers',
    Scene: AudiobookBanner,
  },
  'why-do-older-adults-fall': {
    title: 'A man walking toward a crossing, looking down at his ringing phone instead of the curb',
    Scene: StreetBanner,
  },
  'help-a-parent-lower-fall-risk': {
    title: 'A fridge door with a note saying walk together on Tuesday at 10 am, a calendar with walk days marked, and walking shoes by the wall',
    Scene: FridgeBanner,
  },
  'why-balance-training-alone-isnt-enough': {
    title: 'Two halves: a man practising balance standing still at a kitchen counter, and a woman with headphones and her dog needing balance on a walk while counting down',
    Scene: BalanceAloneBanner,
  },
  'what-is-dual-task-training': {
    title: 'Two lanes, words to remember above and footsteps below, joining in one man walking with headphones on',
    Scene: DualTaskBanner,
  },
  'brain-training-off-the-screen': {
    title: 'A phone left face down on a park bench, with footsteps leading away to a woman with headphones out on a walk with her dog',
    Scene: OffScreenBanner,
  },
};

/**
 * The picture for one blog post. `decorative` hides it from screen readers (the
 * blog index cards, where the post title sits right below). An unknown slug gets
 * nothing rather than a generic picture, so a new post is noticed and drawn.
 */
export function PostBanner({ slug, decorative, className = 'rounded-3xl' }: { slug: string; decorative?: boolean; className?: string }) {
  const banner = POST_BANNERS[slug];
  if (!banner) return null;
  return (
    <svg
      viewBox="0 0 1200 300"
      className={`w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMid slice"
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': banner.title })}
    >
      {!decorative && <title>{banner.title}</title>}
      <banner.Scene />
    </svg>
  );
}

/**
 * Daily brain games: the day's mystery, as the app draws it. Walt is behind the
 * curtain with only his shoes showing, three of the five lights are on, and
 * somebody has just guessed wrong. WHY this picture (the day Striddle became one
 * mystery a day; owner approved the curtain, 2026-12-27): one question and one
 * answer explain the game faster than a sentence, and no other page has a
 * stage. WHY it is a closed curtain: the page's own mystery is further down.
 */
export function StriddleScene() {
  const cloth = '#D9634A';
  const fold = '#C4523C';
  const light = '#E4775C';
  const deep = '#B54A33';
  const gold = '#F0B84C';
  const scallops = (y: number, w: number, d: number) =>
    Array.from({ length: Math.ceil(480 / w) }, (_, i) => `Q${i * w + w / 2} ${y + d} ${(i + 1) * w} ${y}`).join(' ');
  return (
    <Frame title="A small theatre stage with the curtain closed. Walt's brown shoes show under it, and three of the five lights along the front are on. Somebody asks, are you a tortoise? Walt answers, a tortoise! Slow down. Not me.">
      <rect width={480} height={400} fill={cloth} />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i}>
          <rect x={i * 30 + 4} y={40} width={8} height={244} fill={fold} />
          <rect x={i * 30 + 18} y={40} width={5} height={244} fill={light} />
        </g>
      ))}
      {/* the floor under the hem, and the shoes that give him away */}
      <rect x={0} y={284} width={480} height={72} fill="#C98B4E" />
      <path d="M60 356 L110 284 M160 356 L180 284 M240 356 V284 M320 356 L300 284 M420 356 L370 284" stroke="#A96F3B" strokeWidth={2.5} opacity={0.7} />
      <path d={`M0 280 ${scallops(284, 40, 20)} V282 H0 Z`} fill={cloth} />
      <path d={`M0 284 ${scallops(284, 40, 20)}`} fill="none" stroke={gold} strokeWidth={5} />
      <ellipse cx={240} cy={342} rx={104} ry={9} fill={deep} opacity={0.22} />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${240 + side * 8} 0) scale(${side} 1)`}>
          <rect x={14} y={290} width={34} height={22} fill="#9C8F6B" />
          <path d="M2 336 V316 C2 302 20 300 40 302 C52 316 82 312 86 336 Z" fill="#6E4527" />
          <path d="M44 306 C54 316 72 314 80 324" stroke="#A9764A" strokeWidth={4} fill="none" strokeLinecap="round" />
          <rect x={0} y={333} width={88} height={9} rx={4} fill="#3F2716" />
        </g>
      ))}
      {/* the front of the stage: a light for every clue */}
      <rect x={0} y={354} width={480} height={46} fill="#7A5033" />
      <rect x={0} y={354} width={480} height={5} fill="#94643F" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={96 + i * 72} cy={380} r={14} fill={i < 3 ? '#FFE7A3' : '#5C3B26'} stroke={i < 3 ? gold : '#94643F'} strokeWidth={3} />
          <Label x={96 + i * 72} y={385.5} size={15} weight={700} anchor="middle" color={i < 3 ? ART.ink : '#E8D5BC'}>{i + 1}</Label>
        </g>
      ))}
      {/* the pelmet */}
      <path d={`M0 0 H480 V44 ${Array.from({ length: 6 }, (_, i) => `Q${480 - i * 80 - 40} 82 ${480 - (i + 1) * 80} 44`).join(' ')} Z`} fill={deep} />
      <path d={`M480 44 ${Array.from({ length: 6 }, (_, i) => `Q${480 - i * 80 - 40} 82 ${480 - (i + 1) * 80} 44`).join(' ')}`} fill="none" stroke={gold} strokeWidth={5} strokeLinejoin="round" />
      {/* what was said, theirs on the right as in the app */}
      <Card x={238} y={98} w={206} h={50} fill="#DDEBD8">
        <Label x={20} y={32} size={18} weight={700}>Are you a tortoise?</Label>
      </Card>
      <Card x={36} y={168} w={256} h={78}>
        <Label x={20} y={33} size={18} weight={700}>A tortoise! Slow down.</Label>
        <Label x={20} y={58} size={18} weight={700}>Not me.</Label>
      </Card>
    </Frame>
  );
}

/**
 * Brain exercises while walking (2026-12-25): June and Biscuit passing a row of
 * houses, keeping three counts at once. WHY this picture: it plays one of the
 * page's own exercises, and the tally on the card is the true count of what is
 * drawn (two red doors, one dog, one bicycle), so a reader can check it. If a
 * door, dog or bicycle is ever added or removed, change the tally too, and keep June clear of
 * the doors.
 */
export function WalkingExercisesScene() {
  const red = '#C4553F';
  const houses = [
    { x: 14, wall: '#F3DDB8', roof: '#B98A5E', door: red, no: '12' },
    { x: 168, wall: '#E3ECDD', roof: '#7C9A6B', door: ART.teal, no: '14' },
    { x: 322, wall: '#F6E7D0', roof: '#A9785A', door: red, no: '16' },
  ];
  const tally = [
    ['Red doors', 2],
    ['Dogs', 1],
    ['Bicycles', 1],
  ] as const;
  return (
    <Frame title="June walks past a row of three houses with Biscuit the dog, headphones on. A card keeps three counts at once: two red doors, one dog and one bicycle, which is what the picture shows">
      <rect width={480} height={400} fill="#D5E9EE" />
      {houses.map((h) => (
        <g key={h.no} transform={`translate(${h.x} 0)`}>
          <rect x={0} y={176} width={144} height={128} fill={h.wall} />
          <path d="M-10 180 L72 122 L154 180 Z" fill={h.roof} />
          <rect x={18} y={200} width={40} height={40} rx={4} fill="#fff" />
          <rect x={22} y={204} width={32} height={32} rx={2} fill="#A9CCD6" />
          <path d="M38 204 V236 M22 220 H54" stroke="#fff" strokeWidth={3} />
          <rect x={84} y={222} width={40} height={82} rx={4} fill={h.door} />
          <circle cx={116} cy={266} r={3} fill={ART.sunHalo} />
          <rect x={90} y={196} width={28} height={19} rx={5} fill={ART.card} />
          <Label x={104} y={210.5} size={13} weight={700} anchor="middle">{h.no}</Label>
        </g>
      ))}
      <rect x={0} y={300} width={480} height={100} fill="#E7DCC8" />
      <rect x={0} y={300} width={480} height={7} fill="#CDBFA6" />
      <path d="M120 307 L96 400 M250 307 L244 400 M380 307 L400 400" stroke="#D6C9B1" strokeWidth={2.5} />
      {/* the bicycle, against the middle house */}
      <g transform="translate(180 274) scale(0.9)" fill="none" stroke={ART.navy} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
        <circle cx={0} cy={16} r={17} />
        <circle cx={50} cy={16} r={17} />
        <path d="M0 16 L15 -8 H40 L22 16 Z M22 16 L13 -14 M7 -15 H19 M50 16 L38 -17 M38 -17 L47 -20" stroke={ART.honeyDark} />
      </g>
      <Cast kind="june" headphones x={52} y={376} s={0.22} />
      <Biscuit x={344} y={380} s={0.2} />
      {/* the three counts */}
      <Card x={296} y={10} w={168} h={94} rotate={2} float={0.6}>
        {tally.map(([what, n], i) => (
          <g key={what} transform={`translate(18 ${28 + i * 26})`}>
            <Label x={0} y={0} size={16}>{what}</Label>
            <path d={Array.from({ length: n }, (_, k) => `M${112 + k * 11} 1 V-13`).join(' ')} stroke={ART.forest} strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
      </Card>
    </Frame>
  );
}
