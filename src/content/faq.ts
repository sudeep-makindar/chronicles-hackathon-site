import { EVENT, LINKS } from './event'
import { SCHEDULE, PENDING_LABEL } from './schedule'
import { CHAPTER_SUPPORT } from './about'
import { CONTACT } from './site'

/**
 * Orientation (FAQ). Miss Minutes asks each question. Anything the organizers
 * haven't announced says so, instead of guessing.
 */

export interface FaqItem {
  id: string
  q: string
  a: string
  /** Optional flavour line she says when this question is opened. */
  quip?: string
}

const vit = SCHEDULE.find((s) => s.id === 'vit-chapter')!

export const FAQ: FaqItem[] = [
  {
    id: 'what',
    q: 'What is Chronicles?',
    a: `A ${EVENT.eventType.toLowerCase()} by the ${EVENT.organizer}, ${EVENT.host}. Colleges run their own chapter rounds, and the best teams meet at one Grand Finale.`,
  },
  {
    id: 'chapters',
    q: 'How do the chapters work?',
    a: `Each participating college hosts a chapter round named for its district, like "Chronicles — Chennai Chapter". The top ${EVENT.qualifiersPerCollege} teams from every chapter qualify for the Grand Finale.`,
    quip: 'Think of each college as its own little timeline, sugar.',
  },
  {
    id: 'finale',
    q: 'When and where is the Grand Finale?',
    a: `${EVENT.finaleDate}, at ${EVENT.finaleVenue}.`,
  },
  {
    id: 'vit-round',
    q: 'When is the VIT Chennai chapter round?',
    a: `${vit.date}, ${vit.time}, at ${vit.location}. It's an ${vit.detail?.toLowerCase()}.`,
  },
  {
    id: 'register',
    q: 'How do I register?',
    a: `Registration runs on ${LINKS.register.platform}. ${LINKS.register.href ? 'Use the Register button at the top of this page.' : 'The link will appear on this page as soon as it opens.'}`,
    quip: 'Report for processing. I promise it only takes a minute.',
  },
  {
    id: 'who',
    q: 'Who can participate, and how big can a team be?',
    a: `${EVENT.eligibility}. Teams have ${EVENT.teamSize.min}–${EVENT.teamSize.max} members.`,
    quip: 'Four or five Variants per squad, hon. No lone wolves.',
  },
  {
    id: 'fee',
    q: 'Is there a registration fee?',
    a: 'It depends on your college. Each chapter college sets its own registration details, so check your chapter round.',
  },
  {
    id: 'travel',
    q: 'Do I need to travel for the finale? What about food and stay?',
    a: `Qualifying teams meet at ${EVENT.finaleVenue} for the Grand Finale. Travel, food and stay details: ${PENDING_LABEL.toLowerCase()}.`,
  },
  {
    id: 'contact',
    q: 'Who do I contact?',
    a: `Email ${CONTACT.email}, or call ${CONTACT.coordinators.map((c) => `${c.name} (${c.phone})`).join(' or ')}.`,
  },
  {
    id: 'host',
    q: 'How do I bring Chronicles to my college?',
    a: `Use "${LINKS.hostChapter.label}" on this page. Every chapter college gets: ${CHAPTER_SUPPORT.map((s) => s.charAt(0).toLowerCase() + s.slice(1)).join('; ')}.`,
    quip: 'Ooh, a new branch! The Timekeepers love expansion.',
  },
]
