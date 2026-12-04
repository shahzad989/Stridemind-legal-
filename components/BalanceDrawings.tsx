// Line drawings for /balance-exercises-for-seniors, one per exercise.
//
// WHY DRAWINGS (2026-12-03): about 260 US searches a month ask for "balance
// exercises for seniors with pictures", and a single pose shows where the hands
// and feet go faster than a paragraph does. Each drawing shows the one position
// that matters, with an arrow for direction where the move travels, in the style
// of the CDC's own exercise sheets. Hand-drawn SVG rather than photos: no stock
// licensing, tiny, sharp at any size, and the figure stays the same person.
//
// Every drawing includes the support the written steps ask for (chair, wall,
// handrail), because a drawing without it would quietly contradict the safety
// notes. Figure in the brand green, props and floor in grey.

type DrawingProps = { title: string; children: React.ReactNode };

const FIGURE = '#166534';
const PROP = '#9CA3AF';

function Drawing({ title, children }: DrawingProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={title}
      className="w-40 h-40 sm:w-44 sm:h-44 flex-shrink-0"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>{title}</title>
      {/* floor */}
      <line x1="16" y1="222" x2="224" y2="222" stroke={PROP} strokeWidth="3" />
      {children}
    </svg>
  );
}

function Head({ cx, cy }: { cx: number; cy: number }) {
  return <circle cx={cx} cy={cy} r="15" stroke={FIGURE} strokeWidth="6" />;
}

function Limb({ d }: { d: string }) {
  return <path d={d} stroke={FIGURE} strokeWidth="7" />;
}

function Arrow({ d, tip }: { d: string; tip: string }) {
  return (
    <>
      <path d={d} stroke={PROP} strokeWidth="3" strokeDasharray="6 6" />
      <path d={tip} stroke={PROP} strokeWidth="3" />
    </>
  );
}

export function ChairRiseDrawing() {
  return (
    <Drawing title="Rising from a chair: leaning forward with weight over the feet, hands lifting off the seat">
      {/* chair */}
      <path d="M34 84 V222 M34 150 H96 M90 150 V222" stroke={PROP} strokeWidth="5" />
      {/* figure mid-rise, leaning forward */}
      <Head cx={152} cy={74} />
      <Limb d="M102 140 L142 92" />
      <Limb d="M102 140 L140 162 L134 216 L152 216" />
      <Limb d="M138 98 L128 132 L106 152" />
      <Arrow d="M176 150 Q196 112 190 70" tip="M180 80 L190 68 L198 82" />
    </Drawing>
  );
}

export function SidewaysWalkDrawing() {
  return (
    <Drawing title="Sideways walking: stepping one foot out to the side with knees slightly bent">
      <Head cx={112} cy={44} />
      <Limb d="M112 60 V130" />
      <Limb d="M112 76 L92 104 L88 128" />
      <Limb d="M112 76 L132 104 L136 128" />
      <Limb d="M112 130 L96 174 L94 216 L80 216" />
      <Limb d="M112 130 L138 172 L152 212 L166 212" />
      <Arrow d="M176 186 H218" tip="M208 178 L218 186 L208 194" />
    </Drawing>
  );
}

export function GrapevineDrawing() {
  return (
    <Drawing title="Grapevine: crossing one foot over the other while moving sideways">
      <Head cx={112} cy={44} />
      <Limb d="M112 60 V130" />
      <Limb d="M112 76 L86 100 L74 116" />
      <Limb d="M112 76 L138 100 L150 116" />
      {/* back leg */}
      <Limb d="M108 130 L104 174 L126 216 L140 216" />
      {/* front leg crossing over */}
      <Limb d="M116 130 L124 172 L100 216 L86 216" />
      <Arrow d="M168 186 H214" tip="M204 178 L214 186 L204 194" />
    </Drawing>
  );
}

export function HeelToToeDrawing() {
  return (
    <Drawing title="Heel-to-toe walk: one foot directly in front of the other, eyes looking ahead">
      {/* Inset: the two feet seen from above, heel touching toes on one line. From
          the side the feet merge into one stroke, so this is what makes the
          exercise readable. */}
      <line x1="192" y1="128" x2="192" y2="214" stroke={PROP} strokeWidth="2" strokeDasharray="3 6" />
      <ellipse cx="192" cy="150" rx="9" ry="16" stroke={FIGURE} strokeWidth="4" />
      <ellipse cx="192" cy="184" rx="9" ry="16" stroke={FIGURE} strokeWidth="4" />
      <Head cx={116} cy={44} />
      <Limb d="M114 60 L112 130" />
      <Limb d="M114 76 L96 104 L86 122" />
      <Limb d="M114 76 L134 102 L146 118" />
      {/* back leg, toes at the front heel */}
      <Limb d="M112 130 L104 174 L98 214 L120 214" />
      {/* front leg, heel against back toes */}
      <Limb d="M112 130 L120 174 L124 214 L146 214" />
      {/* looking ahead */}
      <Arrow d="M138 44 H200" tip="M190 36 L200 44 L190 52" />
    </Drawing>
  );
}

export function OneLegStandDrawing() {
  return (
    <Drawing title="One-leg stand: facing a wall with fingertips touching it, one foot lifted behind">
      {/* wall */}
      <path d="M196 18 V222" stroke={PROP} strokeWidth="5" />
      <path d="M204 40 L214 30 M204 80 L214 70 M204 120 L214 110 M204 160 L214 150 M204 200 L214 190" stroke={PROP} strokeWidth="3" />
      <Head cx={120} cy={44} />
      <Limb d="M118 60 L116 130" />
      {/* arms forward, fingertips on the wall */}
      <Limb d="M118 78 L156 86 L192 88" />
      {/* standing leg, slight bend */}
      <Limb d="M116 130 L124 174 L118 216 L136 216" />
      {/* lifted leg, foot back */}
      <Limb d="M116 130 L106 172 L78 178" />
    </Drawing>
  );
}

export function StepUpDrawing() {
  return (
    <Drawing title="Step-up: one foot on a step, holding the handrail">
      {/* step */}
      <path d="M134 222 V178 H214 V222" stroke={PROP} strokeWidth="5" />
      {/* handrail and post */}
      <path d="M70 116 L214 92 M206 94 V178" stroke={PROP} strokeWidth="5" />
      <Head cx={122} cy={44} />
      <Limb d="M120 60 L116 128" />
      {/* hand on the rail */}
      <Limb d="M120 78 L142 100 L156 104" />
      {/* back leg on the floor */}
      <Limb d="M116 128 L106 172 L98 216 L116 216" />
      {/* front leg on the step */}
      <Limb d="M116 128 L148 144 L150 176 L168 176" />
    </Drawing>
  );
}
