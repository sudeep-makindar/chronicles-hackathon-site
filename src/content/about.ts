import { EVENT, STATS } from './event'

/**
 * "What is Chronicles" copy. The themed line is flavour; the plain summary
 * carries the facts and must stay in sync with event.ts.
 */

export const MANIFESTO = {
  fileNo: 'CHR-0000-ORIGIN',
  themed:
    'The multiverse is branching. Across India, colleges are opening timelines of their own, and every timeline is running the same experiment: what can a team of student builders create while the clock is running?',
  plain: `${EVENT.name} is a ${EVENT.eventType.toLowerCase()} by the ${EVENT.organizer}, ${EVENT.host}. Each participating college hosts its own chapter round. The top ${EVENT.qualifiersPerCollege} teams from every chapter advance to the Grand Finale at ${EVENT.finaleVenue} on ${EVENT.finaleDate}.`,
}

/** Shown as dials. Labels say "targeted" / "projected" because these are goals, not results. */
export const STAT_DIALS = [
  { value: STATS.collegesLabel, label: 'Colleges', note: 'Targeted', fill: 0.72 },
  { value: STATS.participantsLabel, label: 'Builders', note: 'Projected across chapters', fill: 0.88 },
  { value: '1', label: 'Grand Finale', note: `${EVENT.finaleShort} · ${EVENT.finaleVenue}`, fill: 1 },
]

export const STEPS = [
  {
    n: '01',
    title: 'Chapter round',
    themed: 'Branch event',
    body: 'Each participating college runs its own Chronicles hackathon, named for its district: Chronicles — [Your district] Chapter.',
  },
  {
    n: '02',
    title: `Top ${EVENT.qualifiersPerCollege} qualify`,
    themed: 'Variants selected',
    body: `The top ${EVENT.qualifiersPerCollege} teams from every chapter earn a place at the Grand Finale.`,
  },
  {
    n: '03',
    title: 'Grand Finale',
    themed: 'The Nexus',
    body: `Every timeline converges at ${EVENT.finaleVenue} on ${EVENT.finaleDate}.`,
  },
]

/** What every chapter college receives (from the SWC pitch). */
export const CHAPTER_SUPPORT = [
  'One unified platform: website, portals and logistics support',
  'Tech credits from Chronicles sponsors',
  'Problem statements and use cases',
  'One shared set of evaluation criteria',
]

export const JOIN = {
  kicker: 'Represent your district',
  title: 'Your college could be the next timeline.',
  body: 'Run a Chronicles chapter round at your college and send your top teams to the Grand Finale.',
  chapterName: 'Chronicles — [Your district] Chapter',
}
