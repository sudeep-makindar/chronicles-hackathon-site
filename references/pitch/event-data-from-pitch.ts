/**
 * CHRONICLES — editable presentation content.
 *
 * Every fact shown in the deck lives in this file. Update names, statuses and
 * details here; the slides read from it.
 */

export type StatusKind =
  | 'confirmed' // formally established
  | 'interest' // expressed interest, not yet confirmed
  | 'proposed' // proposed by the organizing team
  | 'planned' // planned, not yet built
  | 'intended' // intended platform / arrangement
  | 'verify' // status or deliverables to be verified
  | 'tbd' // to be decided / finalized
  | 'target' // an ambition, not a result
  | 'projection' // a conditional projection

export const EVENT = {
  name: 'Chronicles',
  tagline: 'One Multiverse. Infinite Possibilities.',
  organizer: 'Microsoft Innovation Club',
  organizerShort: 'MIC',
  host: 'VIT Chennai',
  eventType: 'Multi-college hackathon',

  vitRoundDate: '5 December 2026',
  vitRoundShort: '5 Dec',
  vitRoundVenue: 'Kamaraj Auditorium',
  vitRoundFormat: '8-hour sprint',
  vitRoundTime: '8:00 AM – 6:30 PM',
  finaleDate: '12–13 December 2026',
  finaleShort: '12–13 Dec',
  year: '2026',

  qualifiersPerCollege: 5,
  targetColleges: 25, // shown as "25+"
  participantsPerCollege: { min: 350, max: 450 },
  finaleTeams: '~100',
  judges: 16,
  internationalJurors: 3,

  chapterNames: [
    'Chronicles — Chennai Chapter',
    'Chronicles — Delhi Chapter',
    'Chronicles — [College’s district] Chapter',
    'Chronicles Grand Finale — VIT Chennai',
  ],
}

const fmt = (n: number) => n.toLocaleString('en-IN')

/** Total internal-round participants across all target colleges. */
export const totalParticipants = {
  min: EVENT.targetColleges * EVENT.participantsPerCollege.min,
  max: EVENT.targetColleges * EVENT.participantsPerCollege.max,
}
export const perCollegeLabel = `${EVENT.participantsPerCollege.min}–${EVENT.participantsPerCollege.max}`
export const totalParticipantsLabel = `${fmt(totalParticipants.min)}–${fmt(totalParticipants.max)}+`
export const targetCollegesLabel = `${EVENT.targetColleges}+`

/** Colleges that have confirmed participation. */
export const CONFIRMED_COLLEGES = [
  { name: 'MBIT', city: 'Hyderabad' },
  { name: 'SNU', city: 'Delhi' },
  { name: 'SASTRA', city: 'Thanjavur' },
  { name: 'Kongu Engineering College', city: 'Erode' },
  { name: 'Valluvar College', city: 'Karur' },
]
export const confirmedChapters = 4

// ─── Sponsors: credits & in-kind ──────────────────────────────────────────────
export interface CreditPartner {
  name: string
  field: string
  offer: string
}

export const CREDIT_PARTNERS: CreditPartner[] = [
  { name: 'OpenAI', field: 'ChatGPT', offer: 'ChatGPT Plus for every Grand Finale participant · worth ₹50 lakh+' },
  { name: 'ElevenLabs', field: 'Voice AI', offer: '₹20 lakh worth of credits' },
  { name: 'n8n', field: 'Workflow automation', offer: '₹15 lakh worth of credits' },
  { name: 'TrainSec', field: 'Cybersecurity training', offer: '~₹10 lakh of cybersecurity courses for winners' },
  { name: 'CodeCrafters', field: 'Developer learning', offer: '₹3.5 lakh worth of credits' },
  { name: 'XYZ Domains', field: 'Domains', offer: '$5,000 worth of credits' },
  { name: 'Domele Domains', field: 'Domains', offer: '$2,000 worth of credits' },
  { name: 'MongoDB', field: 'Developer data platform', offer: 'Premium-tier database access for all participants' },
  { name: 'DeepOcean', field: 'Technology platform', offer: '3 months of platform access for all participants' },
  { name: 'Logitech', field: 'Hardware', offer: 'Hardware prizes: keyboards and mice' },
  { name: 'Unstop', field: 'Competitions platform', offer: 'Goodies: stickers, T-shirts, notebooks and merch' },
]

/** Headline for the credits slide (sum of the confirmed rupee and dollar values above). */
export const CREDITS_HEADLINE = '₹1 crore+'

// ─── Sponsors: internships ────────────────────────────────────────────────────
export const INTERNSHIP_PARTNERS = [
  { name: 'Skillmate', field: 'Cybersecurity', city: 'Chennai' },
  { name: 'Relevance', field: 'Artificial intelligence', city: 'Chennai' },
  { name: 'Monolith Solutions', field: 'Cybersecurity', city: '' },
  { name: 'Arpina Solutions', field: 'Health tech', city: '' },
  { name: 'Healthmate AI', field: 'Health tech · AI/ML', city: '' },
  { name: 'D Square Cyber Labs', field: 'Fintech', city: '' },
]

// ─── Sponsors: monetary ───────────────────────────────────────────────────────
export interface MoneySponsor {
  name: string
  note: string
  /** Rupee amount used for totals. */
  inr: number
  /** True when the amount is an estimate ("approximately"). */
  approx?: boolean
}

/** Only confirmed amounts count toward the confirmed total. Move a sponsor from
 *  `expected` to `confirmed` once its contribution is finalized. */
export const MONETARY = {
  confirmed: [
    { name: 'Spicy Samayal', note: 'Startup', inr: 45000 },
  ] as MoneySponsor[],
  expected: [
    { name: 'MGM Healthcare', note: 'Healthcare', inr: 90000, approx: true },
    { name: 'Sarvam AI', note: 'AI', inr: 60000, approx: true },
    { name: 'Relevance', note: 'AI · Chennai', inr: 50000 },
    { name: 'Royal Enfield', note: 'Automotive', inr: 30000, approx: true },
    { name: 'Exasol', note: 'Germany · ~$300', inr: 30000, approx: true },
  ] as MoneySponsor[],
  snacks: { name: 'Farmly', note: 'Snacks partner', value: '~₹80,000 worth of snacks' },
}

export const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`
const sum = (list: MoneySponsor[]) => list.reduce((t, s) => t + s.inr, 0)
export const confirmedMonetaryTotal = sum(MONETARY.confirmed)
export const expectedMonetaryTotal = sum(MONETARY.expected)

// ─── Judging panel ────────────────────────────────────────────────────────────
export const JURY_BACKGROUNDS = ['Oracle', 'Startup founders', 'MNCs', 'Industry professionals']

export const EVALUATION_DIMENSIONS = [
  'Innovation',
  'Technical implementation',
  'Problem-solving',
  'Feasibility',
  'Potential impact',
]

// ─── Platform support for every chapter ───────────────────────────────────────
export const INFRASTRUCTURE = [
  {
    name: 'Official hackathon website',
    purpose: 'One reliable source for event information, chapters and schedules.',
    audience: 'Participants & colleges',
    icon: 'Globe',
  },
  {
    name: 'VIT Eventshub',
    purpose: 'Registration through the university’s own event platform.',
    audience: 'Participants',
    icon: 'Ticket',
  },
  {
    name: 'Team & table management portal',
    purpose: 'Tracks teams and allocates tables at the venue.',
    audience: 'Participants & organizers',
    icon: 'LayoutGrid',
  },
  {
    name: 'Digital venue map',
    purpose: 'Helps participants find their tables, halls and facilities.',
    audience: 'Participants',
    icon: 'Map',
  },
  {
    name: 'Event management portal',
    purpose: 'Coordinates organizers, schedules and on-ground communication.',
    audience: 'Organizing committee',
    icon: 'Workflow',
  },
  {
    name: 'Judging & jury portal',
    purpose: 'Structured scoring against the rubric, with consolidated results.',
    audience: 'Jury',
    icon: 'ClipboardCheck',
  },
] as const

export const CHAPTER_SUPPORT = [
  { need: 'Unified platform', via: 'Every portal above, plus logistical support, in one place for Chronicles' },
  { need: 'Tech credits', via: 'Credits from our sponsor companies for every chapter' },
  { need: 'Problem statements', via: 'Problem statements and use cases for each college' },
  { need: 'Evaluation criteria', via: 'One shared set of evaluation criteria for every chapter' },
]

// ─── Benefits for participating colleges ──────────────────────────────────────
export const COLLEGE_BENEFITS = [
  { title: 'Technical credits & resources', detail: 'Selected credits and technology resources from partners, where available.' },
  { title: 'Developer tools', detail: 'Access to relevant tools from the partner ecosystem.' },
  { title: 'A ready framework', detail: 'A structured format for conducting the internal hackathon round.' },
  { title: 'A path to the Grand Finale', detail: 'The top five teams advance to the Grand Finale at VIT Chennai.' },
  { title: 'Listing on Unstop', detail: 'Event listing and relevant benefits on Unstop.' },
  { title: 'Marketing support', detail: 'Outreach through MIC’s outer circle.' },
  { title: 'Further support', detail: 'Other useful resources identified during planning.' },
]

// ─── Value for VIT Chennai ────────────────────────────────────────────────────
export const INSTITUTIONAL_VALUE = [
  {
    title: 'External reach & a host’s role',
    detail: `${totalParticipantsLabel} students across ${targetCollegesLabel} colleges, with VIT Chennai hosting the Grand Finale.`,
    icon: 'Globe',
  },
  { title: 'One of the largest', detail: 'One of the largest structured hackathons ever held at VIT Chennai.', icon: 'Landmark' },
  { title: 'An elite tech community', detail: 'Creates an elite community of student builders across India, led from VIT Chennai.', icon: 'Network' },
  { title: 'Lasting relationships', detail: 'Long-term working relationships with colleges and industry partners.', icon: 'Handshake' },
  { title: 'Industry exposure', detail: 'Connects students with industry jurors, sponsors and internship partners.', icon: 'Building2' },
  { title: 'Student leadership', detail: 'VIT Chennai students both compete in and organize a national-scale initiative.', icon: 'Users' },
  { title: 'Inter-college collaboration', detail: 'A shared platform for student developers across participating colleges.', icon: 'Lightbulb' },
] as const

// ─── Execution timeline ───────────────────────────────────────────────────────
/** Phases, left to right. Only the two fixed dates are real; others are sequence only. */
export const PHASES = [
  { id: 'prep', label: 'Preparation', sub: 'Dates to be finalized' },
  { id: 'rounds', label: 'Chapter rounds', sub: 'Other colleges: dates TBD' },
  { id: 'qualify', label: 'Qualification', sub: 'Teams confirmed' },
  { id: 'finale', label: 'Grand Finale', sub: '12–13 Dec 2026' },
] as const

type PhaseId = (typeof PHASES)[number]['id']

/** Indicative sequence of workstreams across phases (from, to inclusive). */
export const WORKSTREAMS: { name: string; from: PhaseId; to: PhaseId }[] = [
  { name: 'College outreach & coordination', from: 'prep', to: 'rounds' },
  { name: 'Internal-round planning', from: 'prep', to: 'rounds' },
  { name: 'Registration & participant verification', from: 'prep', to: 'qualify' },
  { name: 'Judge coordination', from: 'prep', to: 'finale' },
  { name: 'Venue & equipment planning', from: 'prep', to: 'finale' },
  { name: 'Digital infrastructure preparation', from: 'prep', to: 'finale' },
  { name: 'Qualifying-team confirmation', from: 'rounds', to: 'qualify' },
  { name: 'Event logistics & participant support', from: 'qualify', to: 'finale' },
  { name: 'Evaluation & results', from: 'finale', to: 'finale' },
]
