import { EVENT } from './event'

/**
 * Jury ("Hunter roster"). Counts come from the SWC pitch; names and photos
 * are not announced yet, so every badge is a placeholder until `name` is set.
 */

export interface Juror {
  slot: number
  international: boolean
  name: string | null
  title: string | null
  photo: string | null
}

export const JURY: Juror[] = Array.from({ length: EVENT.judges }, (_, i) => ({
  slot: i + 1,
  international: i < EVENT.internationalJurors,
  name: null,
  title: null,
  photo: null,
}))

export const JURY_COPY = {
  // "Oracle" is also cited in the pitch; add it here once the juror's employer agrees to be named.
  backgrounds: ['Startup founders', 'MNC engineers and leaders', 'Industry professionals'],
  evaluation: ['Innovation', 'Technical implementation', 'Problem-solving', 'Feasibility', 'Potential impact'],
  evaluationNote: 'Subject to the final rubric.',
  pendingName: 'Classified',
  pendingTitle: 'Variant file pending',
}
