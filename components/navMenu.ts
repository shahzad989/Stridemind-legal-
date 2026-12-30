import {
  BookOpen, CalendarDays, ChartLine, ClipboardList, Drama, Footprints, Gift, Headphones,
  LifeBuoy, MessageCircleQuestion, Microscope, Newspaper, PersonStanding, Puzzle, Scale, Smartphone, UserRound, Volume2, type LucideIcon,
} from 'lucide-react';

// Everything the header's menus offer, in one list.
//
// WHY four groups instead of five plain links (owner, 2026-12-30: "the website
// has a lot to it and the front header does not do it justice"): the mystery you
// can play in a browser, the walking video, the balance moves, the fall tests and
// the comparison of apps could only be reached from the footer. They are grouped
// by what a visitor came to do (play, exercise, learn, see the app), because a
// newcomer does not know our names for things.
//
// A new page goes in one of these groups, and in the footer and app/sitemap.ts.
// Every number here is a count of what is on the page it points to (six moves,
// six exercises, five games in the video, six apps), so change both together.
// The labels carry no ages, also where the page's own title says "seniors":
// people search for that word, but nobody wants to be called it by a menu.

export type MenuId = 'play' | 'exercises' | 'learn' | 'app';
export type MenuLink = { label: string; body: string; href: string; Icon: LucideIcon };
export type MenuGroup = { id: MenuId; label: string; lead: MenuLink & { cta: string }; links: MenuLink[] };

export const MENU: MenuGroup[] = [
  {
    id: 'play',
    label: 'Play',
    lead: {
      label: 'Play today’s mystery',
      body: 'Walt gives you five clues, and you work out what he is. It is free, and you can play it right here.',
      href: '/today',
      cta: 'Play now',
      Icon: Drama,
    },
    links: [
      { label: 'Make a mystery for someone', body: 'Tell Walt three true things, and he makes a guessing game you can send.', href: '/make-a-mystery', Icon: Gift },
      { label: 'Our daily brain game', body: 'See how it works, with a whole mystery to try.', href: '/daily-brain-games', Icon: CalendarDays },
      { label: 'Brain games without a screen', body: 'Here are ten memory, word and number games you can play anywhere.', href: '/brain-games-for-seniors', Icon: Puzzle },
    ],
  },
  {
    id: 'exercises',
    label: 'Exercises',
    lead: {
      label: 'Brain exercises while walking',
      body: 'Press play and follow along with five walking games, or try six exercises on your own.',
      href: '/brain-exercises-while-walking',
      cta: 'Watch the video',
      Icon: Footprints,
    },
    links: [
      { label: 'Balance exercises at home', body: 'Here are six moves to practise, with a drawing of each one.', href: '/balance-exercises-for-seniors', Icon: PersonStanding },
      { label: 'Walk with your own podcast', body: 'Short thinking tasks join in while you listen.', href: '/#own-audio', Icon: Headphones },
    ],
  },
  {
    id: 'learn',
    label: 'Learn',
    lead: {
      label: 'The science',
      body: 'See what 44 studies found about moving and thinking at the same time.',
      href: '/science',
      cta: 'Read the research',
      Icon: Microscope,
    },
    links: [
      { label: 'Fall risk tests explained', body: 'Learn what the common tests measure and what the scores mean.', href: '/fall-risk-screening', Icon: ClipboardList },
      { label: 'Brain training apps compared', body: 'We put six apps side by side, ours included.', href: '/brain-training-alternatives', Icon: Scale },
      { label: 'Blog', body: 'Read articles on walking, thinking and balance.', href: '/blog', Icon: Newspaper },
    ],
  },
  {
    id: 'app',
    label: 'The app',
    lead: {
      label: 'How it works',
      body: 'You put in your earbuds, start walking and think along. Your phone stays in your pocket.',
      href: '/#how-it-works',
      cta: 'See how it works',
      Icon: Smartphone,
    },
    links: [
      { label: 'What a session sounds like', body: 'Read along with part of a real walk.', href: '/#what-it-sounds-like', Icon: Volume2 },
      { label: 'Ways to train', body: 'There are games, guided walks, a story and sessions at home.', href: '/#ways', Icon: BookOpen },
      { label: 'The monthly check-in', body: 'See how you are doing over time.', href: '/#check-in', Icon: ChartLine },
      { label: 'Common questions', body: 'Find out what is free and what Premium costs.', href: '/#faq', Icon: MessageCircleQuestion },
      { label: 'Support', body: 'Get help with the app or your subscription.', href: '/support', Icon: LifeBuoy },
      { label: 'About us', body: 'Find out who builds Stridemind, and why.', href: '/about', Icon: UserRound },
    ],
  },
];
