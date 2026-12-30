// Walt, June and Biscuit for the website's pictures.
//
// WHY THESE THREE (owner, 2026-12-03: "redo the actual man from the graphics to
// be walt or june... your generated person is ugly"): the site's own stick
// figure was a stranger. Walt (teal shirt, dark beard) and June (honey
// cardigan, glasses) are the cast people meet in the app and the shorts, so the
// website now shows the same two, and Biscuit where a dog fits.
//
// Ported line for line from the app's components/Characters.tsx (react-native-svg
// there, plain SVG here) with the app's colours copied in, so a change to how
// they look should be made in both places. Kept from the app: adult proportions,
// the faces the owner approved round by round on 2026-11-29 and 11-30, no grey
// hair (they are in their forties).
//
// Added here, not in the app: over-ear headphones (`headphones`), because on a
// walk or a home session the audio is the point; and a one-leg balance stand
// (`pose="oneLeg"`) for the balance pictures.
//
// Coordinates as in the app: feet on y = 0, a person about 890 units tall,
// facing right. Place with translate(x y) scale(s); scale(-s s) faces left.

type Pt = [number, number];
type Kind = 'june' | 'walt';
export type Held = 'book' | 'cup' | 'phone' | null;

const CAST = {
  june: {
    skin: '#F3CBB0', skinShade: '#DDAA8C', hair: '#C9A063', hairShade: '#A7803F', hairStreak: '#A7803F',
    beard: '', beardShade: '',
    top: '#E2A93A', topShade: '#C38E26', inner: '#FBF7EF', trousers: '#2F3A56', trousersShade: '#232C43',
    shoe: '#FBFBFB', sole: '#C9CDD3', brow: '#8A6A45', lips: '#B5574B', blush: '#EBA08B',
  },
  walt: {
    skin: '#EDC2A2', skinShade: '#D29F80', hair: '#5B4636', hairShade: '#45352A', hairStreak: '#4E3C2E',
    beard: '#5E4838', beardShade: '#46352A',
    top: '#2F7D78', topShade: '#22605C', inner: '#2F7D78', trousers: '#B49A73', trousersShade: '#957D5A',
    shoe: '#5E3F2B', sole: '#3C281B', brow: '#4A3829', lips: '#5E3528', blush: '#E59C86',
  },
} as const;
type Look = (typeof CAST)[Kind];

const C = {
  eyeWhite: '#FFFFFF',
  pupil: '#2A2A33',
  lid: '#3A2E2A',
  glasses: '#3B3A44',
  collarTip: '#D7DADF',
  bookPage: '#FFFDF6',
  bookPageShade: '#EFE6D2',
  bookCover: '#B4473A',
  bookLine: '#C9BFA8',
  // Terracotta, not cream: a cream mug vanished against the kitchen wall in the
  // families picture, the only one with mugs.
  cup: '#D9674A',
  // Headphones: a dark band with a soft teal cushion, so they read at small sizes
  // against both June's honey hair and Walt's dark brown.
  phones: '#2B3A55',
  phonesCushion: '#3F5A7A',
  dogFur: '#B5835A',
  dogFurLight: '#D8AE86',
  dogEar: '#8E6440',
  dogNose: '#2B2321',
  terracotta: '#D9674A',
  honey: '#E2A93A',
};

const poly = (pts: Pt[]) => pts.map((p) => p.join(',')).join(' ');

function Limb({ pts, w, color }: { pts: Pt[]; w: number; color: string }) {
  return <polyline points={poly(pts)} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />;
}

function legs(phase: number, stride: number) {
  return [0, Math.PI].map((off) => {
    const ph = phase + off;
    const thigh = Math.sin(ph) * 0.42 * stride;
    const bend = Math.cos(ph) > 0 ? Math.cos(ph) * 0.7 * stride : 0;
    const hip: Pt = [0, -380];
    const knee: Pt = [hip[0] + 192 * Math.sin(thigh), hip[1] + 192 * Math.cos(thigh)];
    const shin = thigh - bend;
    const ankle: Pt = [knee[0] + 172 * Math.sin(shin), knee[1] + 172 * Math.cos(shin)];
    const footA = -shin * 0.35 + (Math.cos(ph) > 0.2 ? -0.25 * stride : 0);
    return { knee, ankle, footA };
  });
}

function Shoe({ at, a, look }: { at: Pt; a: number; look: Look }) {
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${(a * 180) / Math.PI})`}>
      <path d="M -22 -10 Q -24 -26 -4 -26 L 22 -24 Q 48 -20 52 -2 L 52 6 L -24 6 Z" fill={look.shoe} />
      <rect x={-25} y={2} width={79} height={9} rx={4} fill={look.sole} />
    </g>
  );
}

const SEAT_HEIGHT = 190;
const SIT_DROP = 380 - SEAT_HEIGHT;
const twoHanded = (h: Held) => h === 'book';

function HeldItem({ item, at }: { item: Held; at: Pt }) {
  if (item === 'book') {
    return (
      <g transform={`translate(${at[0] - 4} ${at[1] - 30}) rotate(-12) scale(1.45)`}>
        <path d="M -64 -44 Q -32 -54 0 -40 L 0 34 Q -32 22 -64 32 Z" fill={C.bookPage} stroke={C.bookLine} strokeWidth={3} />
        <path d="M 64 -44 Q 32 -54 0 -40 L 0 34 Q 32 22 64 32 Z" fill={C.bookPageShade} stroke={C.bookLine} strokeWidth={3} />
        <path d="M -70 34 Q -34 24 0 38 Q 34 24 70 34 L 70 42 Q 34 32 0 46 Q -34 32 -70 42 Z" fill={C.bookCover} />
      </g>
    );
  }
  if (item === 'cup') {
    return (
      <g transform={`translate(${at[0] + 6} ${at[1] - 30})`}>
        <path d="M -30 -34 L 30 -34 L 24 30 Q 0 40 -24 30 Z" fill={C.cup} />
        <path d="M 28 -20 Q 56 -16 50 6 Q 44 20 24 16" fill="none" stroke={C.cup} strokeWidth={9} />
      </g>
    );
  }
  if (item === 'phone') {
    // A phone held up and glanced at: the screen lit, the one thing pulling the
    // eyes off the path (the falls post).
    return (
      <g transform={`translate(${at[0] + 10} ${at[1] - 40}) rotate(-14)`}>
        <rect x={-22} y={-40} width={44} height={80} rx={9} fill="#2B3A55" />
        <rect x={-16} y={-32} width={32} height={62} rx={4} fill="#BFE3F0" />
      </g>
    );
  }
  return null;
}

/**
 * Over-ear headphones: the near cup, and a band that goes over the head.
 *
 * WHY a filled shape per person (owner, 2026-12-30: "fix the headphones"): the band
 * used to be one thick line, the same for both. It stood off the head with sky
 * showing under it and ended in a hook over the forehead. This one lies on the hair,
 * and past the crown its lower edge IS the edge of the hair, so it narrows to
 * nothing where it goes behind the head. Walt's and June's hair have different
 * outlines, so change the hair and the band has to follow.
 */
const BAND: Record<Kind, string> = {
  june: 'M -26 -785 C -33 -835 -20 -884 14 -885 C 37 -886 55 -876 65 -855 C 52 -865 38 -871 25 -872 C 3 -870 -15 -836 -10 -785 Z',
  walt: 'M -26 -785 C -33 -835 -18 -879 19 -880 C 43 -881 61 -871 72 -851 C 59 -860 45 -866 31 -867 C 7 -866 -15 -836 -10 -785 Z',
};

function Headphones({ kind }: { kind: Kind }) {
  return (
    <g>
      <path d={BAND[kind]} fill={C.phones} />
      <ellipse cx={-14} cy={-768} rx={22} ry={31} fill={C.phones} />
      <ellipse cx={-17} cy={-768} rx={14} ry={22} fill={C.phonesCushion} />
    </g>
  );
}

function Torso({ kind, look }: { kind: Kind; look: Look }) {
  return kind === 'june' ? (
    <g>
      <path d="M -52 -392 Q -56 -490 -55 -570 Q -53 -626 -26 -648 Q 2 -668 52 -640 Q 66 -520 58 -392 Q 0 -380 -52 -392 Z" fill={look.top} />
      <path d="M 26 -652 L 54 -638 Q 60 -570 58 -526 Z" fill={look.inner} />
      <path d="M 18 -650 L 46 -526 L 58 -392" fill="none" stroke={look.topShade} strokeWidth={5} />
      {[-560, -500, -440].map((y) => (
        <circle key={y} cx={50 - (y + 640) * 0.02} cy={y} r={5} fill={look.topShade} />
      ))}
      <rect x={-54} y={-405} width={114} height={20} rx={8} fill={look.topShade} />
    </g>
  ) : (
    <g>
      <path d="M -54 -392 Q -58 -490 -57 -572 Q -55 -628 -28 -650 Q 2 -670 54 -642 Q 68 -520 60 -392 Q 0 -380 -54 -392 Z" fill={look.top} />
      <path d="M -8 -668 Q 16 -678 42 -662 L 46 -636 Q 16 -648 -10 -642 Z" fill={look.topShade} />
      <line x1={40} y1={-656} x2={54} y2={-566} stroke={look.topShade} strokeWidth={5} strokeLinecap="round" />
      <rect x={48} y={-572} width={10} height={16} rx={3} fill={C.collarTip} />
    </g>
  );
}

// ---------- faces (the app's, unchanged) ----------

function pupilInEye(cx: number, cy: number, rx: number, ry: number, px: number, py: number, pr: number): string {
  const ox = (px - cx) / rx;
  const oy = (py - cy) / ry;
  const pts: string[] = [];
  const N = 48;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const dx = Math.cos(t);
    const dy = Math.sin(t);
    const ux = dx / rx;
    const uy = dy / ry;
    const a = ux * ux + uy * uy;
    const b = 2 * (ox * ux + oy * uy);
    const c = ox * ox + oy * oy - 1;
    const toEdge = (-b + Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a);
    const d = Math.min(pr, toEdge);
    pts.push(`${(px + d * dx).toFixed(2)} ${(py + d * dy).toFixed(2)}`);
  }
  return `M ${pts.join(' L ')} Z`;
}

const EYE_HEIGHT = 5.6;
function NarrowEye({ cx, cy, rx, pr, px }: { cx: number; cy: number; rx: number; pr: number; px: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={EYE_HEIGHT} fill={C.eyeWhite} />
      <path d={pupilInEye(cx, cy, rx, EYE_HEIGHT, cx + px, cy, pr)} fill={C.pupil} />
      <circle cx={cx + px * 2} cy={cy - 2} r={1.4} fill={C.eyeWhite} />
    </g>
  );
}

function WaltHead({ smile, headphones }: { smile: number; headphones: boolean }) {
  const look = CAST.walt;
  const eye = (cx: number, cy: number, f: number) => <NarrowEye cx={cx} cy={cy} rx={11 * f} pr={6.2 * Math.max(f, 0.78)} px={1.5 * f} />;
  return (
    <g>
      <path d="M -48 -760 Q -60 -830 -10 -856 Q 44 -874 76 -838 Q 86 -820 82 -808 L -20 -790 Z" fill={look.hair} />
      <path d="M -40 -800 Q -46 -862 16 -864 Q 74 -864 84 -800 Q 90 -770 86 -748 Q 82 -716 66 -700 Q 46 -686 22 -690 Q -16 -696 -34 -730 Q -44 -760 -40 -800 Z" fill={look.skin} />
      <ellipse cx={-14} cy={-768} rx={13} ry={20} fill={look.skin} />
      <path d="M -16 -778 Q -8 -768 -16 -756" fill="none" stroke={look.skinShade} strokeWidth={4} strokeLinecap="round" />
      <path d="M 2 -746 Q 4 -710 28 -696 Q 52 -684 72 -698 Q 86 -712 86 -732 Q 78 -728 68 -732 Q 54 -736 40 -728 Q 24 -730 14 -748 Z" fill={look.beard} opacity={0.9} />
      <path d="M 2 -746 Q 4 -710 28 -696 Q 52 -684 72 -698 Q 86 -712 86 -732" fill="none" stroke={look.beardShade} strokeWidth={4} opacity={0.6} />
      <path d="M 46 -742 Q 62 -752 82 -742 Q 70 -734 46 -742 Z" fill={look.beardShade} />
      <path d="M -46 -790 Q -56 -858 4 -870 Q 60 -880 84 -836 Q 70 -840 54 -832 Q 30 -836 16 -824 Q 0 -820 -10 -800 Q -24 -792 -30 -770 Z" fill={look.hair} />
      {[[-38, -800, -24, -838], [-30, -830, 10, -856]].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 + 6} ${(y1 + y2) / 2 - 6} ${x2} ${y2}`} fill="none" stroke={look.hairStreak} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      ))}
      {headphones && <Headphones kind="walt" />}
      <ellipse cx={46} cy={-742} rx={12} ry={7} fill={look.blush} opacity={0.45} />
      {eye(42, -772, 1)}
      {eye(74, -774, 0.65)}
      <path d="M 30 -783 Q 42 -791 54 -786" fill="none" stroke={look.brow} strokeWidth={7} strokeLinecap="round" />
      <path d="M 68 -787 Q 76 -792 82 -788" fill="none" stroke={look.brow} strokeWidth={6.5} strokeLinecap="round" />
      <path d="M 61 -770 Q 68 -760 65 -756 Q 61 -752 55 -755" fill="none" stroke={look.skinShade} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 50 -724 Q 62 ${-724 + 9 * smile} 76 ${-728 - 2 * smile}`} fill="none" stroke={look.lips} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}

function Head({ kind, smile, headphones }: { kind: Kind; smile: number; headphones: boolean }) {
  if (kind === 'walt') return <WaltHead smile={smile} headphones={headphones} />;
  const look = CAST.june;
  const eye = (cx: number, cy: number, rx: number) => (
    <g>
      <NarrowEye cx={cx} cy={cy} rx={rx} pr={5.8} px={1.5} />
      <path d={`M ${cx - rx - 0.5} ${cy - EYE_HEIGHT * 0.4} Q ${cx} ${cy - EYE_HEIGHT * 1.55} ${cx + rx + 0.5} ${cy - EYE_HEIGHT * 0.4}`} fill="none" stroke={C.lid} strokeWidth={2.6} strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      <path d="M -62 -706 Q -82 -790 -48 -846 C -30 -876 20 -892 62 -858 Q 90 -834 88 -790 L 30 -800 L -2 -720 Q -30 -700 -62 -706 Z" fill={look.hair} />
      <path d="M -40 -800 Q -46 -862 16 -864 Q 74 -864 84 -800 Q 90 -770 86 -748 Q 82 -716 66 -700 Q 46 -686 22 -690 Q -16 -696 -34 -730 Q -44 -760 -40 -800 Z" fill={look.skin} />
      <path d="M -50 -796 Q -54 -876 22 -874 Q 80 -868 88 -812 Q 70 -830 40 -818 Q 18 -808 -4 -790 Q -24 -782 -50 -796 Z" fill={look.hair} />
      <path d="M 4 -852 Q 40 -846 70 -826" fill="none" stroke={look.hairShade} strokeWidth={4} strokeLinecap="round" />
      {headphones && <Headphones kind="june" />}
      <ellipse cx={34} cy={-746} rx={11} ry={6.5} fill={look.blush} opacity={0.45} />
      {eye(42, -772, 8.5)}
      {eye(73, -773, 8.5)}
      <path d="M 30 -788 Q 42 -796 54 -791" fill="none" stroke={look.brow} strokeWidth={5} strokeLinecap="round" />
      <path d="M 68 -792 Q 76 -797 82 -793" fill="none" stroke={look.brow} strokeWidth={4.5} strokeLinecap="round" />
      <path d="M 61 -770 Q 68 -760 65 -756 Q 61 -752 55 -755" fill="none" stroke={look.skinShade} strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M 43 -724 Q 55 ${-724 + 9 * smile} 68 ${-728 - 2 * smile}`} fill="none" stroke={look.lips} strokeWidth={5} strokeLinecap="round" />
      <g fill="none" stroke={C.glasses} strokeWidth={4}>
        <rect x={27} y={-786} width={30} height={26} rx={10} />
        <rect x={62} y={-786} width={22} height={26} rx={9} />
        <line x1={57} y1={-776} x2={62} y2={-776} />
        <line x1={27} y1={-778} x2={headphones ? 9 : -16} y2={headphones ? -781 : -786} />
      </g>
    </g>
  );
}

// ---------- the person ----------

type PersonProps = {
  kind: Kind;
  /** walk: mid-step (phase picks the moment); stand; oneLeg: balance stand, hands forward on a counter; sit: on a seat SEAT_HEIGHT high. */
  pose?: 'walk' | 'stand' | 'oneLeg' | 'sit';
  phase?: number;
  smile?: number;
  holding?: Held;
  headphones?: boolean;
};

export function Person({ kind, pose = 'walk', phase = 1.2, smile = 0.7, holding = null, headphones = false }: PersonProps) {
  if (pose === 'sit') return <SittingPerson kind={kind} smile={smile} holding={holding} headphones={headphones} />;
  const look = CAST[kind];
  const stride = pose === 'walk' ? 1 : 0;
  const bob = -Math.abs(Math.sin(phase)) * 7 * stride;
  const L = legs(phase, stride);
  const sh: Pt = [2, -632 + bob];
  const hip: Pt = [0, -380 + bob];

  const arms = [0, Math.PI].map((off, i) => {
    if (pose === 'oneLeg') {
      // Both hands forward, resting on the counter at about hip height (the
      // NHS one-leg stand holds a support), the far hand a touch behind.
      const elbow: Pt = [sh[0] + 46 - i * 12, sh[1] + 150];
      return { elbow, hand: [elbow[0] + 128 - i * 12, elbow[1] + 34] as Pt };
    }
    if (holding && (i === 0 || twoHanded(holding))) {
      const elbow: Pt = [sh[0] + 28 - i * 10, sh[1] + 140];
      return { elbow, hand: [elbow[0] + 112, elbow[1] - 38] as Pt };
    }
    const a = -Math.sin(phase + off) * 0.42 * stride + (stride === 0 ? 0.06 : 0);
    const elbow: Pt = [sh[0] + 140 * Math.sin(a), sh[1] + 140 * Math.cos(a)];
    const fa = a + 0.28 + 0.15 * stride * Math.max(0, Math.sin(phase + off));
    const hand: Pt = [elbow[0] + 128 * Math.sin(fa), elbow[1] + 128 * Math.cos(fa)];
    return { elbow, hand };
  });

  const leg = (i: number, color: string) => {
    if (pose === 'oneLeg') {
      if (i === 0) {
        // the standing leg, straight with a soft knee
        const k: Pt = [8, -190];
        const an: Pt = [2, -8];
        return (
          <g>
            <Limb pts={[hip, k, an]} w={50} color={color} />
            <Shoe at={[an[0] + 6, an[1] + 12]} a={0} look={look} />
          </g>
        );
      }
      // the lifted leg: knee bent, foot raised behind
      const k: Pt = [-18, -196];
      const an: Pt = [-166, -262];
      return (
        <g>
          <Limb pts={[hip, k, an]} w={50} color={color} />
          <Shoe at={[an[0] - 8, an[1] + 10]} a={-1.15} look={look} />
        </g>
      );
    }
    const l = L[i];
    const k: Pt = [l.knee[0], l.knee[1] + bob];
    const an: Pt = [l.ankle[0], l.ankle[1] + bob];
    return (
      <g>
        <Limb pts={[hip, k, an]} w={50} color={color} />
        <Shoe at={[an[0] + 6, an[1] + 12]} a={l.footA} look={look} />
      </g>
    );
  };
  const arm = (i: number, color: string) => (
    <g>
      <Limb pts={[sh, arms[i].elbow, arms[i].hand]} w={38} color={color} />
      <circle cx={arms[i].hand[0]} cy={arms[i].hand[1] + 6} r={19} fill={i ? look.skinShade : look.skin} />
    </g>
  );

  return (
    <g>
      {leg(1, look.trousersShade)}
      {arm(1, look.topShade)}
      <rect x={-4} y={-702 + bob} width={36} height={62} rx={14} fill={look.skinShade} />
      <g transform={`translate(0 ${bob})`}>
        <Torso kind={kind} look={look} />
      </g>
      {leg(0, look.trousers)}
      <g transform={`translate(0 ${bob})`}>
        <Head kind={kind} smile={smile} headphones={headphones} />
      </g>
      {pose !== 'oneLeg' && <HeldItem item={holding} at={arms[0].hand} />}
      {arm(0, look.top)}
    </g>
  );
}

function SittingPerson({ kind, smile, holding, headphones }: { kind: Kind; smile: number; holding: Held; headphones: boolean }) {
  const look = CAST[kind];
  const hip: Pt = [0, -SEAT_HEIGHT];
  const leg = (dx: number, color: string) => {
    const k: Pt = [178 + dx, -SEAT_HEIGHT - 4];
    const an: Pt = [186 + dx, -26];
    return (
      <g>
        <Limb pts={[[hip[0] + dx, hip[1]], k, an]} w={50} color={color} />
        <Shoe at={[an[0] + 6, an[1] + 14]} a={0} look={look} />
      </g>
    );
  };
  const sh: Pt = [2, -632 + SIT_DROP];
  const arm = (i: number, color: string) => {
    const elbow: Pt = [sh[0] + 34 - i * 10, sh[1] + 136];
    const up = holding && (i === 0 || twoHanded(holding));
    const hand: Pt = up ? [elbow[0] + 118, elbow[1] - 34] : [elbow[0] + 92, elbow[1] + 70];
    return (
      <g>
        <Limb pts={[sh, elbow, hand]} w={38} color={color} />
        <circle cx={hand[0]} cy={hand[1] + 6} r={19} fill={i ? look.skinShade : look.skin} />
      </g>
    );
  };
  const front: Pt = [sh[0] + 34 + 118, sh[1] + 136 - 34];
  return (
    <g>
      {leg(-16, look.trousersShade)}
      <path d={`M -52 ${-SEAT_HEIGHT - 26} Q -58 ${-SEAT_HEIGHT + 24} -26 ${-SEAT_HEIGHT + 25} L 12 ${-SEAT_HEIGHT + 25} L 12 ${-SEAT_HEIGHT - 26} Z`} fill={look.trousers} />
      {arm(1, look.topShade)}
      <g transform={`translate(0 ${SIT_DROP})`}>
        <rect x={-4} y={-702} width={36} height={62} rx={14} fill={look.skinShade} />
        <Torso kind={kind} look={look} />
      </g>
      {leg(0, look.trousers)}
      <g transform={`translate(0 ${SIT_DROP})`}>
        <Head kind={kind} smile={smile} headphones={headphones} />
      </g>
      <HeldItem item={holding} at={front} />
      {arm(0, look.top)}
    </g>
  );
}

/** Place a cast member: feet at (x, y), `s` scales the ~890-unit person. */
export function Cast({ x, y, s, flip, ...p }: PersonProps & { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Person {...p} />
    </g>
  );
}

// ---------- Biscuit ----------

function DogHead() {
  return (
    <>
      <circle cx={134} cy={-272} r={54} fill={C.dogFur} />
      <ellipse cx={184} cy={-252} rx={42} ry={28} fill={C.dogFurLight} />
      <ellipse cx={220} cy={-262} rx={13} ry={10} fill={C.dogNose} />
      <path d="M 196 -232 Q 206 -226 216 -236" fill="none" stroke={C.dogNose} strokeWidth={4} strokeLinecap="round" />
      <circle cx={156} cy={-288} r={8} fill={C.dogNose} />
      <circle cx={159} cy={-291} r={2.6} fill={C.eyeWhite} />
      <path d="M 146 -304 Q 156 -310 166 -304" fill="none" stroke={C.dogEar} strokeWidth={4} strokeLinecap="round" />
      <path d="M 104 -316 Q 136 -330 132 -290 Q 128 -248 108 -226 Q 92 -244 94 -282 Q 96 -306 104 -316 Z" fill={C.dogEar} />
    </>
  );
}

/** Biscuit trotting (or standing), facing right, feet at (x, y). */
export function Biscuit({ x, y, s, flip, phase = 0.9, stride = 1, wag = 0.25 }: { x: number; y: number; s: number; flip?: boolean; phase?: number; stride?: number; wag?: number }) {
  const legSwing = (off: number) => Math.sin(phase + off) * 22 * stride;
  const legPath = (lx: number, swing: number) => `M ${lx} -150 L ${lx + swing} -14`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g transform={`rotate(${(wag * 180) / Math.PI} -128 -196)`}>
        <path d="M -128 -196 Q -172 -220 -176 -282" fill="none" stroke={C.dogFur} strokeWidth={24} strokeLinecap="round" />
      </g>
      <path d={legPath(-92, legSwing(Math.PI))} stroke={C.dogEar} strokeWidth={30} strokeLinecap="round" />
      <path d={legPath(82, legSwing(0))} stroke={C.dogEar} strokeWidth={30} strokeLinecap="round" />
      <ellipse cx={-14} cy={-176} rx={132} ry={60} fill={C.dogFur} />
      <ellipse cx={4} cy={-142} rx={92} ry={26} fill={C.dogFurLight} />
      <path d={legPath(-62, legSwing(0))} stroke={C.dogFur} strokeWidth={32} strokeLinecap="round" />
      <path d={legPath(108, legSwing(Math.PI))} stroke={C.dogFur} strokeWidth={32} strokeLinecap="round" />
      <ellipse cx={-56 + legSwing(0)} cy={-6} rx={22} ry={11} fill={C.dogFurLight} />
      <ellipse cx={114 + legSwing(Math.PI)} cy={-6} rx={22} ry={11} fill={C.dogFurLight} />
      <path d="M 70 -220 Q 96 -280 136 -282 L 150 -214 Q 128 -160 92 -148 Z" fill={C.dogFur} />
      <ellipse cx={112} cy={-182} rx={30} ry={38} fill={C.dogFurLight} />
      <path d="M 84 -232 Q 116 -214 150 -232" fill="none" stroke={C.terracotta} strokeWidth={14} strokeLinecap="round" />
      <circle cx={120} cy={-212} r={9} fill={C.honey} />
      <DogHead />
    </g>
  );
}

/** Biscuit lying down, awake, head up (under a table, by a chair). */
export function BiscuitLying({ x, y, s, flip }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -132 -40 Q -170 -10 -120 -6 Q -60 -2 -20 -12" fill="none" stroke={C.dogFur} strokeWidth={22} strokeLinecap="round" />
      <ellipse cx={-14} cy={-68} rx={140} ry={64} fill={C.dogFur} />
      <ellipse cx={8} cy={-24} rx={104} ry={20} fill={C.dogFurLight} />
      <path d="M 70 -22 L 196 -18" stroke={C.dogEar} strokeWidth={28} strokeLinecap="round" />
      <path d="M 64 -12 L 210 -10" stroke={C.dogFur} strokeWidth={30} strokeLinecap="round" />
      <ellipse cx={214} cy={-10} rx={22} ry={12} fill={C.dogFurLight} />
      <path d="M 90 -150 Q 120 -170 136 -110 L 120 -40 L 70 -60 Z" fill={C.dogFur} />
      <path d="M 84 -150 Q 116 -132 150 -150" fill="none" stroke={C.terracotta} strokeWidth={14} strokeLinecap="round" />
      <circle cx={118} cy={-130} r={9} fill={C.honey} />
      <g transform="translate(-14 112)">
        <DogHead />
      </g>
    </g>
  );
}
