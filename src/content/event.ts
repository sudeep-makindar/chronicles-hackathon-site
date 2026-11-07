/**
 * CHRONICLES — core event facts.
 *
 * Every fact on the site is read from src/content/*.ts. Edit here, never in
 * components. Sources: PROJECT_BRIEF.md §2 and references/pitch/event-data-from-pitch.ts.
 * Anything not yet announced is `null` and renders as "Pending temporal clearance".
 */

export const EVENT = {
  name: 'Chronicles',
  tagline: 'One Multiverse. Infinite Possibilities.',
  organizer: 'Microsoft Innovation Club',
  organizerShort: 'MIC',
  host: 'VIT Chennai',
  eventType: 'Multi-college hackathon',
  year: 2026,

  /** Countdown target. The Grand Finale start time is not announced yet, so we count to the start of 12 Dec (IST). */
  finaleStartISO: '2026-12-12T00:00:00+05:30',
  finaleDate: '12–13 December 2026',
  finaleShort: '12–13 Dec',
  finaleVenue: 'VIT Chennai',

  qualifiersPerCollege: 5,
  /** A target, not a result. Always shown as "25+ colleges targeted". */
  targetColleges: 25,
  participantsPerCollege: { min: 350, max: 450 },
  finaleTeams: '~100',
  judges: 16,
  internationalJurors: 3,

  // Confirmed by the organizer, 28 Oct 2026.
  eligibility: 'Open to all students',
  teamSize: { min: 4, max: 5 },
  feeNote: 'Set by each chapter college',
} as const

const fmt = (n: number) => n.toLocaleString('en-IN')

export const STATS = {
  collegesLabel: `${EVENT.targetColleges}+`,
  participantsLabel: `${fmt(EVENT.targetColleges * EVENT.participantsPerCollege.min)}+`,
}

/** Public links. `href: null` means the link isn't live yet and the UI shows a placeholder state. */
export const LINKS = {
  register: {
    label: 'Register',
    themed: 'Report for processing',
    platform: 'VIT Eventshub',
    // TODO(organizer): paste the VIT Eventshub registration URL here.
    href: null as string | null,
  },
  hostChapter: {
    label: 'Bring Chronicles to your college',
    themed: 'Represent your district',
    // TODO(organizer): Tally / Google Form / Formspree URL.
    href: null as string | null,
  },
}
