import { Mic, BookOpen, Music } from 'lucide-react';

// The app's picture for walking with your own audio: three tilted covers, a
// music note, a book and a microphone (app repo, components/AudioShelf.tsx,
// "Your shelf", owner 2026-11-24). It replaced the sound ribbon, which the
// site was still showing until 2026-12-04. Colours match the app's
// coverMusic, coverBook and teal tokens.
const COVERS = [
  { Icon: Music, bg: '#7FA0BE', lip: '#5F819F', x: -66, y: 14.8, rotate: -14 },
  { Icon: BookOpen, bg: '#B86B47', lip: '#8E4F31', x: 62, y: 11.1, rotate: 9 },
  { Icon: Mic, bg: '#2F7D78', lip: '#22605C', x: 0, y: -11.1, rotate: 0 },
];

export default function AudioShelf() {
  return (
    <div className="relative h-[170px] w-[240px]" aria-hidden="true">
      {COVERS.map(({ Icon, bg, lip, x, y, rotate }) => (
        <span
          key={bg}
          className="absolute left-1/2 top-1/2 -ml-[50px] -mt-[50px] flex h-[100px] w-[100px] items-center justify-center rounded-3xl"
          style={{ background: bg, borderBottom: `6px solid ${lip}`, transform: `translate(${x}px, ${y}px) rotate(${rotate}deg)` }}
        >
          <Icon size={44} color="#FFFDF8" strokeWidth={2} />
        </span>
      ))}
    </div>
  );
}
