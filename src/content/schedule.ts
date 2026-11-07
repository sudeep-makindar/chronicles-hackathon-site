/**
 * Temporal schedule. Only the VIT Chennai chapter round and the Grand Finale
 * have fixed dates. Everything else stays `null` until announced.
 *
 * `code` is a decorative TVA-style event number, not a fact.
 */

export type ScheduleStatus = 'fixed' | 'tbd'

export interface ScheduleItem {
  id: string
  code: string
  event: string
  themed: string
  date: string | null
  /** Terminal-style date readout, MM.DD.YYYY. */
  dateCode: string | null
  time: string | null
  location: string | null
  detail?: string
  status: ScheduleStatus
}

export const SCHEDULE: ScheduleItem[] = [
  {
    id: 'vit-chapter',
    code: 'CHR-0001=VIT',
    event: 'VIT Chennai chapter round',
    themed: 'Branch event · Chennai',
    date: '5 December 2026',
    dateCode: '12.05.2026',
    time: '8:00 AM – 6:30 PM',
    location: 'Kamaraj Auditorium, VIT Chennai',
    detail: '8-hour sprint',
    status: 'fixed',
  },
  {
    id: 'other-chapters',
    code: 'CHR-00XX=DST',
    event: 'Chapter rounds at other colleges',
    themed: 'Branch events · every district',
    date: null,
    dateCode: null,
    time: null,
    location: 'Each participating college',
    status: 'tbd',
  },
  {
    id: 'finale',
    code: 'CHR-NEXUS=001',
    event: 'Grand Finale',
    themed: 'The Nexus · Convergence',
    date: '12–13 December 2026',
    dateCode: '12.12.2026',
    time: null,
    location: 'VIT Chennai',
    detail: 'Top 5 teams from every chapter',
    status: 'fixed',
  },
]

export const PENDING_LABEL = 'Pending temporal clearance'
