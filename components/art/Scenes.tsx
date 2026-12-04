// Hand-drawn scene illustrations for the content pages' heroes and the blog.
//
// WHY (owner, 2026-12-03: "add pictures and make the new pages more engaging,
// change all pages that are pretty unengaging"): every content page opened with
// the same centred text block on white, then alternating green and white bands of
// text, so nothing on screen said "walking" or "thinking" before the reader had
// to read. Each page now opens on one picture that carries its idea: the games
// floating above a walk, the hand on the counter, the score that may or may not
// leave the phone, the parent and grown child walking together, the research
// becoming a path.
//
// WHY SVG, NOT PHOTOS OR AI IMAGES: no licensing, a few kilobytes each, sharp on
// every screen, and the same walker appears on every page, so the site feels
// like one place. Stock photos of smiling seniors are exactly the "wellness app"
// look the audience distrusts. One warm palette (honey, sage, teal, cream) with
// the brand green as the anchor; flat shapes, no outlines, no gradients beyond a
// soft sky, so the drawings stay calm.
//
// The walker is always an adult with grey hair, dressed for a walk, with
// headphones on outdoor scenes because that is how Stridemind is used. Never
// frail, never using a cane: the audience is active, and the pictures must say
// "capable", not "at risk".
//
// Motion: only the floating cards drift (art-float in globals.css), slowly, and
// not at all under prefers-reduced-motion.

import type { ReactNode } from 'react';

export const ART = {
  sky: '#FBF5E9',
  skyLow: '#F1F6E8',
  sun: '#F2B544',
  sunHalo: '#FBE3AE',
  hillFar: '#DDEBD3',
  hillMid: '#BFD9AE',
  hillNear: '#9CC48A',
  path: '#EFE1C3',
  pathEdge: '#E4D2AC',
  forest: '#166534',
  sage: '#7FB069',
  trunk: '#8A6A4B',
  skin: '#E6B793',
  skinShade: '#D29F7B',
  hairGrey: '#CFCAC2',
  hairDark: '#4A3B33',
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
  counter: '#C9A27A',
  counterTop: '#EDE6DA',
} as const;

const TEXT_FONT = 'var(--font-sans), system-ui, sans-serif';

type FigureProps = {
  x: number;
  y: number;
  s?: number;
  jacket?: string;
  jacketShade?: string;
  hair?: string;
  flip?: boolean;
  headphones?: boolean;
};

function Head({ hair, headphones }: { hair: string; headphones?: boolean }) {
  return (
    <>
      <rect x={-4} y={-131} width={9} height={10} fill={ART.skinShade} />
      <circle cx={2} cy={-141} r={13} fill={ART.skin} />
      <circle cx={15} cy={-139} r={3.2} fill={ART.skin} />
      {/* hair: cap over the top and back of the head */}
      <path d="M-11 -137 C-14 -152 -2 -159 10 -155 C15 -153 16 -149 14 -147 C8 -148 2 -147 -1 -143 C-3 -139 -5 -135 -7 -131 C-9 -132 -10 -134 -11 -137 Z" fill={hair} />
      {headphones && (
        <>
          <path d="M-9 -148 C-6 -158 10 -160 14 -150" stroke={ART.shoe} strokeWidth={3} fill="none" strokeLinecap="round" />
          <ellipse cx={-1} cy={-140} rx={4.5} ry={6.5} fill={ART.shoe} />
        </>
      )}
    </>
  );
}

/** A walker mid-stride, facing right, feet at (x, y), about 160 units tall at s=1. */
export function Walker({
  x,
  y,
  s = 1,
  jacket = ART.teal,
  jacketShade = ART.tealDark,
  hair = ART.hairGrey,
  flip,
  headphones,
}: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* back arm and back leg sit behind the body */}
      <path d="M-4 -112 L-19 -95 L-24 -78" stroke={jacketShade} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-25} cy={-75} r={5} fill={ART.skinShade} />
      <path d="M-2 -68 L-9 -36 L-20 -6" stroke={ART.navyDark} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={-17} cy={-3} rx={11} ry={5} fill={ART.shoe} />
      <path d="M2 -68 L12 -38 L20 -7" stroke={ART.navy} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={25} cy={-3} rx={11} ry={5} fill={ART.shoe} />
      <rect x={-15} y={-124} width={31} height={62} rx={13} fill={jacket} />
      <path d="M5 -112 L17 -93 L25 -78" stroke={jacketShade} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={26} cy={-75} r={5} fill={ART.skin} />
      <Head hair={hair} headphones={headphones} />
    </g>
  );
}

/** Standing on the left leg, right foot lifted behind, both hands forward on a support. */
function OneLegFigure({ x, y, s = 1, jacket = ART.honey, jacketShade = ART.honeyDark, hair = ART.hairGrey }: FigureProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3 -112 L18 -102 L40 -98" stroke={jacketShade} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={43} cy={-98} r={5} fill={ART.skinShade} />
      {/* lifted leg, knee bent, foot behind */}
      <path d="M-2 -68 L-6 -38 L-30 -44" stroke={ART.navyDark} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={-34} cy={-44} rx={6} ry={9} fill={ART.shoe} />
      {/* standing leg */}
      <path d="M2 -68 L4 -36 L2 -7" stroke={ART.navy} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={8} cy={-3} rx={11} ry={5} fill={ART.shoe} />
      <rect x={-15} y={-124} width={31} height={62} rx={13} fill={jacket} />
      <path d="M5 -112 L24 -100 L44 -94" stroke={jacketShade} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={47} cy={-94} r={5} fill={ART.skin} />
      <Head hair={hair} />
    </g>
  );
}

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

/** White card with a soft shadow; content drawn inside in local coordinates. */
function Card({
  x,
  y,
  w,
  h,
  rotate = 0,
  float = 0,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  float?: number;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <g className="art-float" style={{ animationDelay: `${float}s` }}>
        <rect x={2} y={5} width={w} height={h} rx={14} fill="#000" opacity={0.07} />
        <rect width={w} height={h} rx={14} fill={ART.card} />
        {children}
      </g>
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

function Landscape({ sunX = 388, sunY = 92, id }: { sunX?: number; sunY?: number; id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ART.sky} />
          <stop offset="1" stopColor={ART.skyLow} />
        </linearGradient>
      </defs>
      <rect width={480} height={400} fill={`url(#sky-${id})`} />
      <circle cx={sunX} cy={sunY} r={52} fill={ART.sunHalo} opacity={0.7} />
      <circle cx={sunX} cy={sunY} r={32} fill={ART.sun} />
      <path d="M0 248 Q110 205 230 236 T480 222 V400 H0 Z" fill={ART.hillFar} />
      <path d="M0 292 Q140 250 290 284 T480 272 V400 H0 Z" fill={ART.hillMid} />
      {/* the path narrows toward the horizon */}
      <path d="M120 400 C190 352 330 336 298 298 C282 278 318 262 352 256 L366 258 C338 266 312 280 326 298 C356 338 262 362 250 400 Z" fill={ART.path} />
      <path d="M0 352 Q90 330 150 360 L120 400 H0 Z" fill={ART.hillNear} />
      <path d="M480 340 Q400 330 330 372 L310 400 H480 Z" fill={ART.hillNear} />
    </>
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

export function BrainGamesScene() {
  return (
    <Frame title="An older adult walking a country path with headphones on, while a shopping list, a countdown and letter tiles float above like the games being played">
      <Landscape id="games" />
      <Tree x={78} y={300} s={1.1} />
      <Tree x={420} y={292} s={0.8} color={ART.hillNear} />
      <Walker x={232} y={372} s={1.05} headphones />
      <Card x={34} y={40} w={150} h={104} rotate={-5} float={0}>
        <Label x={16} y={28} size={13} color={ART.inkSoft} weight={600}>The market list</Label>
        <Label x={16} y={54} size={16}>Apples</Label>
        <Label x={16} y={76} size={16}>Bread</Label>
        <Label x={16} y={96} size={16} color={ART.inkSoft}>Cheese…</Label>
        <path d="M124 48 l5 5 l10 -11 M124 70 l5 5 l10 -11" stroke={ART.forest} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </Card>
      <Card x={206} y={30} w={128} h={58} rotate={4} float={1.6}>
        <Label x={64} y={37} size={20} weight={700} anchor="middle" color={ART.teal}>100 · 97 · 94</Label>
      </Card>
      <Card x={196} y={118} w={44} h={44} rotate={-8} float={0.8}>
        <Label x={22} y={30} size={22} weight={700} anchor="middle" color={ART.honeyDark}>A</Label>
      </Card>
      <Card x={250} y={126} w={44} h={44} rotate={3} float={2.2}>
        <Label x={22} y={30} size={22} weight={700} anchor="middle" color={ART.honeyDark}>B</Label>
      </Card>
      <Card x={302} y={114} w={44} h={44} rotate={9} float={1.2}>
        <Label x={22} y={30} size={22} weight={700} anchor="middle" color={ART.honeyDark}>C</Label>
      </Card>
    </Frame>
  );
}

export function BalanceScene() {
  return (
    <Frame title="An older adult standing on one leg in a sunny kitchen, both hands resting on the counter, counting down in sevens">
      <rect width={480} height={400} fill={ART.wall} />
      {/* window with the morning outside */}
      <rect x={56} y={58} width={150} height={128} rx={10} fill={ART.skyLow} />
      <circle cx={160} cy={104} r={22} fill={ART.sun} />
      <path d="M56 160 Q110 132 206 150 V186 H56 Z" fill={ART.hillMid} />
      <rect x={56} y={58} width={150} height={128} rx={10} fill="none" stroke={ART.card} strokeWidth={8} />
      <path d="M131 58 V186 M56 122 H206" stroke={ART.card} strokeWidth={6} />
      <rect x={44} y={186} width={174} height={10} rx={4} fill={ART.counterTop} />
      {/* floor */}
      <rect y={340} width={480} height={60} fill={ART.floor} />
      {/* counter */}
      <rect x={286} y={226} width={194} height={114} fill={ART.counter} />
      <rect x={278} y={214} width={210} height={16} rx={4} fill={ART.counterTop} />
      <path d="M330 248 H372 M420 248 H462" stroke={ART.trunk} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
      {/* plant on the counter */}
      <rect x={430} y={186} width={26} height={28} rx={5} fill={ART.honey} />
      <path d="M443 186 C436 166 424 160 418 162 M443 186 C446 164 456 156 464 158 M443 186 V160" stroke={ART.forest} strokeWidth={5} fill="none" strokeLinecap="round" />
      <OneLegFigure x={236} y={342} s={1.18} />
      <Card x={66} y={232} w={120} h={56} rotate={-4} float={0.5}>
        <Label x={60} y={36} size={19} weight={700} anchor="middle" color={ART.teal}>93 · 86 · 79</Label>
      </Card>
    </Frame>
  );
}

export function TransferScene() {
  return (
    <Frame title="A phone showing a game score on the left, and on the right a walker on a real path, with a question of whether the gains on the screen carry over">
      <Landscape id="transfer" sunX={410} sunY={80} />
      <Tree x={440} y={300} s={0.9} />
      <Walker x={300} y={368} s={1} headphones />
      {/* the phone */}
      <g transform="translate(34 56) rotate(-6)">
        <rect x={3} y={8} width={150} height={270} rx={26} fill="#000" opacity={0.08} />
        <rect width={150} height={270} rx={26} fill={ART.navyDark} />
        <rect x={10} y={14} width={130} height={242} rx={18} fill="#334766" />
        <Label x={75} y={50} size={13} anchor="middle" color="#AFC0DA" weight={600}>Level 12</Label>
        <Label x={75} y={82} size={28} anchor="middle" color={ART.card} weight={700}>9,840</Label>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={24 + c * 36}
              y={104 + r * 36}
              width={28}
              height={28}
              rx={7}
              fill={(r + c) % 3 === 0 ? ART.honey : (r + c) % 3 === 1 ? ART.teal : '#5A6E8F'}
            />
          )),
        )}
      </g>
      {/* does it travel? */}
      <path d="M190 190 C222 168 248 172 268 196" stroke={ART.inkSoft} strokeWidth={3} strokeDasharray="2 9" fill="none" strokeLinecap="round" />
      <Card x={206} y={122} w={50} h={50} rotate={6} float={1}>
        <Label x={25} y={35} size={28} weight={700} anchor="middle" color={ART.forest}>?</Label>
      </Card>
    </Frame>
  );
}

export function FallRiskScene() {
  return (
    <Frame title="A chair, a ten-foot line on the floor marked with footsteps, a turning cone and a stopwatch: the Timed Up and Go test laid out in a room">
      <rect width={480} height={400} fill={ART.wall} />
      <rect y={300} width={480} height={100} fill={ART.floor} />
      {/* chair with arms */}
      <g transform="translate(48 300)">
        <rect x={0} y={-150} width={14} height={150} rx={4} fill={ART.trunk} />
        <rect x={0} y={-64} width={86} height={14} rx={4} fill={ART.trunk} />
        <rect x={72} y={-64} width={12} height={64} rx={4} fill={ART.trunk} />
        <rect x={0} y={-150} width={14} height={90} rx={6} fill={ART.honeyDark} />
        <rect x={4} y={-74} width={82} height={14} rx={6} fill={ART.honey} />
        <rect x={0} y={-100} width={78} height={10} rx={5} fill={ART.trunk} />
      </g>
      {/* the walking line and footprints */}
      <path d="M140 342 H408" stroke={ART.card} strokeWidth={4} strokeDasharray="10 10" strokeLinecap="round" />
      {[170, 222, 274, 326].map((fx, i) => (
        <g key={fx} transform={`translate(${fx} ${i % 2 === 0 ? 326 : 358})`} opacity={0.5}>
          {/* a shoe print seen from above, toes to the right */}
          <ellipse cx={6} cy={0} rx={10} ry={6.5} fill={ART.forest} />
          <ellipse cx={-10} cy={0} rx={6} ry={5} fill={ART.forest} />
        </g>
      ))}
      {/* turning cone */}
      <path d="M420 346 L436 300 L452 346 Z" fill={ART.honey} />
      <rect x={426} y={318} width={20} height={7} fill={ART.card} />
      <rect x={412} y={344} width={48} height={7} rx={3} fill={ART.honeyDark} />
      <Label x={274} y={384} size={14} anchor="middle" color={ART.inkSoft} weight={600}>about 10 feet</Label>
      {/* stopwatch */}
      <g transform="translate(330 140)">
        <g className="art-float" style={{ animationDelay: '0.6s' }}>
          <rect x={-10} y={-82} width={20} height={16} rx={4} fill={ART.teal} />
          <circle r={68} fill="#000" opacity={0.06} cx={3} cy={6} />
          <circle r={68} fill={ART.teal} />
          <circle r={56} fill={ART.card} />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1={0}
              y1={-48}
              x2={0}
              y2={i % 3 === 0 ? -40 : -44}
              stroke={ART.inkSoft}
              strokeWidth={i % 3 === 0 ? 3 : 2}
              strokeLinecap="round"
              transform={`rotate(${i * 30})`}
            />
          ))}
          <line x1={0} y1={0} x2={22} y2={-30} stroke={ART.honeyDark} strokeWidth={4} strokeLinecap="round" />
          <circle r={5} fill={ART.ink} />
        </g>
      </g>
    </Frame>
  );
}

export function FamilyScene() {
  return (
    <Frame title="An older parent and their grown child walking side by side along a path on a sunny morning">
      <Landscape id="family" sunX={96} sunY={96} />
      <Tree x={410} y={290} s={1.15} />
      <Tree x={40} y={318} s={0.85} color={ART.hillNear} />
      <Walker x={208} y={374} s={1.04} jacket={ART.honey} jacketShade={ART.honeyDark} headphones />
      <Walker x={286} y={366} s={1.1} jacket={ART.teal} jacketShade={ART.tealDark} hair={ART.hairDark} />
    </Frame>
  );
}

export function StoryScene() {
  return (
    <Frame title="An open notebook whose pages turn into a path winding into the hills, with a walker heading out along it">
      <Landscape id="story" />
      <Tree x={70} y={292} s={0.95} />
      <Walker x={330} y={292} s={0.62} headphones />
      {/* the notebook the path comes out of */}
      <g transform="translate(240 392)">
        <path d="M-200 0 L-186 -78 C-130 -92 -60 -86 0 -64 C60 -86 130 -92 186 -78 L200 0 Z" fill="#000" opacity={0.06} />
        <path d="M-196 -6 L-182 -84 C-128 -96 -58 -90 0 -70 L0 -6 C-60 -24 -130 -24 -196 -6 Z" fill={ART.card} />
        <path d="M196 -6 L182 -84 C128 -96 58 -90 0 -70 L0 -6 C60 -24 130 -24 196 -6 Z" fill="#FAF7F1" />
        {[-58, -46, -34].map((ly) => (
          <path key={ly} d={`M-160 ${ly + 4} C-110 ${ly - 6} -60 ${ly - 4} -24 ${ly + 6}`} stroke={ART.pathEdge} strokeWidth={3} fill="none" strokeLinecap="round" />
        ))}
        {[-58, -46, -34].map((ly) => (
          <path key={`r${ly}`} d={`M24 ${ly + 6} C60 ${ly - 4} 110 ${ly - 6} 160 ${ly + 4}`} stroke={ART.pathEdge} strokeWidth={3} fill="none" strokeLinecap="round" />
        ))}
        <path d="M0 -70 V-6" stroke={ART.pathEdge} strokeWidth={2} />
      </g>
    </Frame>
  );
}

export function ResearchScene() {
  return (
    <Frame title="A walker on a path with headphones, below a stack of research papers and a magnifying glass looking at a rising chart">
      <Landscape id="research" sunX={66} sunY={218} />
      <Tree x={430} y={296} s={0.9} />
      <Walker x={250} y={372} s={1} headphones />
      <Card x={250} y={34} w={170} h={128} rotate={5} float={0.4}>
        <rect x={16} y={18} width={92} height={8} rx={4} fill={ART.inkSoft} opacity={0.5} />
        <rect x={16} y={34} width={130} height={6} rx={3} fill={ART.inkSoft} opacity={0.25} />
        {[0, 1, 2, 3].map((b) => (
          <rect key={b} x={26 + b * 32} y={108 - (b + 1) * 13} width={20} height={(b + 1) * 13} rx={4} fill={b === 3 ? ART.forest : ART.sage} />
        ))}
      </Card>
      <Card x={60} y={60} w={140} h={96} rotate={-6} float={1.4}>
        <rect x={16} y={20} width={84} height={8} rx={4} fill={ART.inkSoft} opacity={0.5} />
        {[38, 52, 66].map((ly) => (
          <rect key={ly} x={16} y={ly} width={108} height={6} rx={3} fill={ART.inkSoft} opacity={0.25} />
        ))}
        <rect x={16} y={80} width={60} height={6} rx={3} fill={ART.inkSoft} opacity={0.25} />
      </Card>
      <g transform="translate(372 150) rotate(-35)">
        <circle r={30} fill={ART.card} opacity={0.35} />
        <circle r={30} fill="none" stroke={ART.honeyDark} strokeWidth={8} />
        <rect x={-6} y={32} width={12} height={46} rx={6} fill={ART.honeyDark} />
      </g>
    </Frame>
  );
}

/**
 * Wide strip for blog posts: the same landscape at a different hour per post, so
 * each article has its own picture without stock photos. `variant` picks the hour.
 */
export function TrailBanner({
  variant = 0,
  title,
  uid,
  className = 'rounded-3xl',
}: {
  variant?: number;
  /** Empty title = decorative (hidden from screen readers), as on the blog cards. */
  title: string;
  /** Unique per page: the blog index shows several banners sharing a variant. */
  uid?: string;
  className?: string;
}) {
  const gid = `banner-sky-${uid ?? variant}`;
  const hours = [
    { sky: ART.sky, low: ART.skyLow, sun: ART.sun, halo: ART.sunHalo, sunX: 980, sunY: 70, far: ART.hillFar, mid: ART.hillMid, jacket: ART.teal, shade: ART.tealDark },
    { sky: '#EAF3F6', low: '#F4F8EC', sun: '#F6CF6B', halo: '#FBEBC0', sunX: 620, sunY: 52, far: '#D3E6CF', mid: '#B3D3A4', jacket: ART.honey, shade: ART.honeyDark },
    { sky: '#FBE9D7', low: '#F7EFE0', sun: '#EE9A4A', halo: '#F8CFA4', sunX: 260, sunY: 96, far: '#E2DEC4', mid: '#C7CF9F', jacket: ART.forest, shade: '#11492A' },
  ];
  const h = hours[Math.abs(variant) % hours.length];
  const walkerX = [420, 760, 560][Math.abs(variant) % 3];
  return (
    <svg
      viewBox="0 0 1200 300"
      className={`w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMid slice"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
    >
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={h.sky} />
          <stop offset="1" stopColor={h.low} />
        </linearGradient>
      </defs>
      <rect width={1200} height={300} fill={`url(#${gid})`} />
      <circle cx={h.sunX} cy={h.sunY} r={54} fill={h.halo} opacity={0.75} />
      <circle cx={h.sunX} cy={h.sunY} r={32} fill={h.sun} />
      <path d="M0 190 Q200 140 420 176 T840 160 T1200 170 V300 H0 Z" fill={h.far} />
      <path d="M0 232 Q260 196 520 226 T1000 214 T1200 222 V300 H0 Z" fill={h.mid} />
      <path d="M0 268 C300 250 520 262 760 254 C940 248 1080 256 1200 252 V300 H0 Z" fill={ART.path} />
      <Tree x={150} y={238} s={1.1} />
      <Tree x={1060} y={226} s={0.95} />
      <Tree x={1110} y={236} s={0.7} color={ART.hillNear} />
      <Walker x={walkerX} y={282} s={0.95} jacket={h.jacket} jacketShade={h.shade} headphones />
    </svg>
  );
}
