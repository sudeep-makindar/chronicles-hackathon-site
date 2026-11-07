import { EVENT } from './event'
import { STEPS } from './about'

/**
 * Copy for the scroll scenes. The multiverse scene shows the real format
 * (chapter round → top 5 → Grand Finale) and names no colleges: branches are
 * numbered, and the last one is an invitation.
 */

export const DOOR_PASS = {
  left: 'One Multiverse.',
  right: 'Infinite Possibilities.',
  caption: '> Stepping through the time door…',
}

export const MULTIVERSE = {
  title: 'The multiverse model',
  label: 'How it works',
  /** Branch labels. No college names, by design. */
  branches: ['Timeline 01', 'Timeline 02', 'Timeline 03', 'Timeline 04', 'Timeline 05', 'Your district?'],
  teamsShownPerChapter: 8, // illustrative dots, not a real team count
  qualifiers: EVENT.qualifiersPerCollege,
  nexus: { name: 'The Nexus', label: 'Grand Finale', where: EVENT.finaleVenue, when: EVENT.finaleDate },
  stages: [
    { ...STEPS[0], caption: 'Every college opens its own timeline and runs a chapter round.' },
    { ...STEPS[1], caption: `The top ${EVENT.qualifiersPerCollege} teams of every chapter are selected. The rest of the branch is… pruned.` },
    { ...STEPS[2], caption: `Every selected team travels the timeline to ${EVENT.finaleVenue}. All timelines converge.` },
  ],
  illustrativeNote: 'Illustration. Team counts per chapter are not to scale.',
}

export const TICKER = [
  EVENT.name.toUpperCase(),
  EVENT.tagline.toUpperCase(),
  `GRAND FINALE · ${EVENT.finaleShort.toUpperCase()} ${EVENT.year}`,
  EVENT.finaleVenue.toUpperCase(),
  'FOR ALL TIME. ALWAYS.',
  'REPORT FOR PROCESSING',
]
