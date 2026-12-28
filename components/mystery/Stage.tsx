// Walt's stage, the same drawing as in the app (components/mystery/
// MysteryStage.tsx in the app's repo): a curtain, his shoes under it, and five
// bulbs, one for each clue. The middle of the curtain shows whose turn it is.
//
// WHY copied by hand and not shared: the app draws with React Native and the
// site with the browser. The numbers are the app's, so change both together.

import type { Curtain } from '@/lib/mystery';
import s from './stage.module.css';

const CLOTH: Record<Curtain, [string, string, string]> = {
  clay: ['#D9674A', '#B54E35', '#EC8A6E'], teal: ['#2F7D78', '#22605C', '#4DA198'], plum: ['#8B6BA8', '#6B4E87', '#A88BC2'], leaf: ['#5C8C4F', '#3F6B36', '#80AD6E'],
  blue: ['#4D8FB3', '#356F90', '#78B1CE'], brick: ['#A8482F', '#823321', '#C66A4E'], pine: ['#3B6F59', '#274F3F', '#5B917A'],
};

export type Mode = 'idle' | 'speak' | 'turn' | 'listen' | 'think';

const W = 480;
// Lower than in the app, so the button under it shows without scrolling.
const H = 320;
const PELMET = 46;
const LIP_Y = H - 46;
const FLOOR_Y = LIP_Y - 60;
const HEM = FLOOR_Y + 4;
const CX = W / 2;
const FEET = LIP_Y - 16;
const FOLDS = 6;
const DROP = 7;
const r1 = (n: number) => Math.round(n * 10) / 10;

function half(left: boolean) {
  const w = W / 2;
  const fw = w / FOLDS;
  const x = (i: number) => (left ? i * fw : w + i * fw);
  let hem = '';
  let dark = '';
  let light = '';
  let trim = `M${r1(x(0))} ${r1(HEM - DROP * 1.3)}`;
  for (let i = FOLDS - 1; i >= 0; i--) hem += `Q${r1(x(i) + fw / 2)} ${HEM + DROP * 2} ${r1(x(i))} ${HEM} `;
  for (let i = 0; i < FOLDS; i++) {
    const a = x(i);
    const b = x(i + 1);
    const low = HEM + DROP * 2;
    trim += ` Q${r1(a + fw / 2)} ${r1(HEM + DROP * 0.7)} ${r1(b)} ${r1(HEM - DROP * 1.3)}`;
    dark += `M${r1(b - fw * 0.2)} 0 C${r1(b - fw * 0.3)} ${r1(HEM * 0.4)} ${r1(b - fw * 0.14)} ${r1(HEM * 0.7)} ${r1(b - fw * 0.32)} ${low} L${r1(b + 1)} ${low} L${r1(b + 1)} 0Z `;
    light += `M${r1(a + fw * 0.26)} 0 C${r1(a + fw * 0.2)} ${r1(HEM * 0.4)} ${r1(a + fw * 0.32)} ${r1(HEM * 0.7)} ${r1(a + fw * 0.22)} ${low} L${r1(a + fw * 0.42)} ${low} C${r1(a + fw * 0.5)} ${r1(HEM * 0.7)} ${r1(a + fw * 0.36)} ${r1(HEM * 0.4)} ${r1(a + fw * 0.42)} 0Z `;
  }
  const edge = left ? w + 1 : w;
  return { body: left ? `M0 0L${edge} 0L${edge} ${HEM}L${w} ${HEM} ${hem}Z` : `M${w} 0L${W} 0L${W} ${HEM} ${hem}Z`, trim, dark, light };
}
const LEFT = half(true);
const RIGHT = half(false);

const RAYS = Array.from({ length: 8 }, (_, i) => {
  const y = FLOOR_Y - (FLOOR_Y - PELMET) * 0.42;
  const at = (k: number) => `${r1(CX + W * Math.cos((k / 8) * Math.PI))} ${r1(y + W * Math.sin((k / 8) * Math.PI))}`;
  return `M${CX} ${r1(y)}L${at(i * 2)}L${at(i * 2 + 1)}Z`;
}).join('');
const PLANKS = Array.from({ length: 9 }, (_, i) => `M${r1(CX + ((i + 1) / 10 - 0.5) * W * 0.9)} ${FLOOR_Y}L${r1(CX + ((i + 1) / 10 - 0.5) * W * 1.35)} ${LIP_Y}`).join('');
const TOP = PELMET - 20;
const swags = Array.from({ length: 7 }, (_, i) => `Q${r1((i + 0.5) * (W / 7))} ${PELMET + 20} ${r1((i + 1) * (W / 7))} ${TOP}`).join('');

function Half({ side, cloth }: { side: 'left' | 'right'; cloth: [string, string, string] }) {
  const p = side === 'left' ? LEFT : RIGHT;
  return (
    <g className={side === 'left' ? s.left : s.right}>
      <clipPath id={`cloth-${side}`}><path d={p.body} /></clipPath>
      <path d={p.body} fill={cloth[0]} />
      <g clipPath={`url(#cloth-${side})`}>
        <path d={p.light} fill={cloth[2]} opacity="0.55" />
        <path d={p.dark} fill={cloth[1]} opacity="0.7" />
        <path d={p.trim} fill="none" stroke="#F2BE55" strokeWidth={DROP * 0.75} />
      </g>
    </g>
  );
}

function Shoe({ x, flip, cuff, tap }: { x: number; flip?: boolean; cuff: boolean; tap?: boolean }) {
  return (
    <g transform={`translate(${x} ${FEET}) scale(${flip ? -0.9 : 0.9} 0.9)`}>
      <g className={tap ? s.tap : undefined}>
        {cuff && <path d="M-22 -74L18 -74L20 -18L-24 -18Z" fill="#A88E68" />}
        {cuff && <path d="M-24 -28L20 -28L21 -17L-25 -17Z" fill="#957D5A" />}
        <path d="M-22 -10Q-24 -26 -4 -26L22 -24Q48 -20 52 -2L52 6L-24 6Z" fill="#6F4529" />
        <path d="M8 -25L22 -24Q30 -23 36 -19" fill="none" stroke="#A4714A" strokeWidth="4" strokeLinecap="round" />
        <rect x="-25" y="2" width="79" height="9" rx="4" fill="#3C281B" />
      </g>
    </g>
  );
}

function Suitcase() {
  return (
    <g transform={`translate(${CX} ${FEET + 2})`}>
      <ellipse cy="5" rx="74" ry="7" fill="#3C281B" opacity="0.25" />
      <path d="M-20 -78V-92Q-20 -99 -13 -99H13Q20 -99 20 -92V-78" fill="none" stroke="#5E3F2B" strokeWidth="8" />
      <rect x="-62" y="-80" width="124" height="84" rx="12" fill="#C98B4E" />
      <rect x="-62" y="-80" width="24" height="84" rx="10" fill="#7A5235" />
      <rect x="38" y="-80" width="24" height="84" rx="10" fill="#7A5235" />
      <circle cx="-10" cy="-50" r="14" fill="#BFE0EA" />
      <path d="M-23 -46Q-10 -58 3 -46A14 14 0 0 1 -23 -46Z" fill="#4E7F43" />
      <rect x="6" y="-40" width="26" height="17" rx="3" transform="rotate(-9 19 -32)" fill="#F7C45C" />
      <rect x="-5" y="-85" width="10" height="10" rx="2" fill="#E2A93A" />
    </g>
  );
}

function Middle({ mode }: { mode: Mode }) {
  const y = PELMET + (HEM - PELMET) * 0.47;
  if (mode === 'idle') return null;
  if (mode === 'speak') {
    return (
      <g>
        <circle cx={CX} cy={y} r="66" fill="#FFFDF8" opacity="0.14" />
        <circle cx={CX} cy={y} r="52" fill="#FFFDF8" opacity="0.14" />
        {[16, 34, 52, 30, 44, 22].map((h, i) => (
          <rect key={i} className={s.bar} style={{ animationDelay: `${i * 70}ms` }} x={CX - 41 + i * 14.6} y={y - h / 2} width="8" height={h} rx="4" fill="#FFFDF8" />
        ))}
      </g>
    );
  }
  if (mode === 'think') {
    return (
      <g>
        <circle cx={CX} cy={y} r="52" fill="#FFFDF8" opacity="0.14" />
        {[0, 1, 2].map((i) => <circle key={i} className={s.dot} style={{ animationDelay: `${i * 160}ms` }} cx={CX + (i - 1) * 22} cy={y} r="6.5" fill="#FFFDF8" />)}
      </g>
    );
  }
  return (
    <g>
      {mode === 'listen' && <circle className={s.voice} cx={CX} cy={y} r="60" fill="#FCE39B" opacity="0.45" />}
      <circle cx={CX} cy={y} r="52" fill="#FFFDF8" stroke="#E2A93A" strokeWidth="7" />
      {mode === 'listen' ? (
        <g transform={`translate(${CX} ${y - 2})`} fill="none" strokeLinecap="round">
          <path d="M0 26V44" stroke="#4A3829" strokeWidth="8" />
          <path d="M-24 -4V4A24 24 0 0 0 24 4V-4" stroke="#4A3829" strokeWidth="5" />
          <rect x="-16" y="-34" width="32" height="50" rx="16" fill="#2F7D78" />
          <path d="M-9 -20H9M-10 -11H10M-10 -2H10" stroke="#E1F0EC" strokeWidth="3" />
        </g>
      ) : (
        <text x={CX} y={y + 20} textAnchor="middle" className="font-display" fontSize="58" fill="#2F7D78">?</text>
      )}
    </g>
  );
}

type Props = { curtain: Curtain; lit: number; mode: Mode; suitcase?: boolean; open?: boolean; art?: string; name?: string };

export default function Stage({ curtain, lit, mode, suitcase = false, open = false, art, name }: Props) {
  const cloth = CLOTH[curtain] ?? CLOTH.clay;
  const turn = mode === 'turn' || mode === 'listen';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`block w-full ${s.stage} ${open ? s.open : ''}`} aria-hidden="true">
      <rect width={W} height={FLOOR_Y + 1} fill="#FBE3AE" />
      <path d={RAYS} fill="#F8D586" opacity="0.75" />
      {!open && <rect y={HEM - 30} width={W} height={FLOOR_Y - HEM + 31} fill="#6E4A30" />}
      <rect y={FLOOR_Y} width={W} height="61" fill="#C98B4E" />
      <path d={PLANKS} stroke="#B07A55" strokeWidth="2" />
      {!open && <rect y={FLOOR_Y} width={W} height="20" fill="#8C5A3C" opacity="0.55" />}
      {turn && <ellipse cx={CX} cy={FEET + 2} rx="150" ry="22" fill="#FFF3CF" opacity="0.4" />}
      {/* The drawing comes from our own server, made by us (daily-mystery/drawings.ts). */}
      {open && art ? <g className={s.art} transform={`translate(${CX} ${FEET + 2}) scale(0.92)`} dangerouslySetInnerHTML={{ __html: art }} /> : null}
      {open && !art && name ? <Placard name={name} /> : null}
      {!suitcase && (
        <>
          <ellipse cx={CX} cy={FEET + 8} rx="83" ry="6" fill="#3C281B" opacity="0.25" />
          <Shoe x={CX - 31} flip cuff={!open} />
          <Shoe x={CX + 31} cuff={!open} tap={!open && mode !== 'speak' && mode !== 'think'} />
        </>
      )}
      <Half side="left" cloth={cloth} />
      <Half side="right" cloth={cloth} />
      {turn && <path d={`M${CX - 34} 0L${CX + 34} 0L${CX + 112} ${HEM + 6}H${CX - 112}Z`} fill="#FFF3CF" opacity="0.28" />}
      {suitcase && <Suitcase />}
      <path d={`M0 0V${TOP}${swags}V0Z`} fill={cloth[1]} />
      <path d={`M0 ${TOP}${swags}`} fill="none" stroke="#F2BE55" strokeWidth="5" />
      {!open && <Middle mode={mode} />}
      <rect y={LIP_Y} width={W} height="46" fill="#7A5235" />
      <rect y={LIP_Y} width={W} height="4" fill="#9A6A45" />
      {[1, 2, 3, 4, 5].map((n) => {
        const on = n <= lit;
        const x = CX + (n - 3) * 64;
        return (
          <g key={n}>
            {on && <circle cx={x} cy={LIP_Y + 24.5} r="21" fill="#F7C45C" opacity="0.5" />}
            <circle cx={x} cy={LIP_Y + 24.5} r="14" fill={on ? '#FFE9A8' : '#5E3F2B'} stroke={on ? '#F7C45C' : '#A4835F'} strokeWidth="2.5" />
            <text x={x} y={LIP_Y + 30} textAnchor="middle" className="font-display" fontSize="16" fill={on ? '#2B2520' : '#E8DCC6'}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
}

// Who he was, when there is no drawing of it: his name in lights.
function Placard({ name }: { name: string }) {
  const size = Math.min(34, 460 / Math.max(8, name.length));
  return (
    <g className={s.art}>
      <rect x={CX - 118} y="92" width="236" height="84" rx="14" fill="#FFFDF8" stroke="#F2BE55" strokeWidth="6" />
      <text x={CX} y={134 + size * 0.35} textAnchor="middle" className="font-display" fontSize={size} fill="#2B2520">{name}</text>
    </g>
  );
}
