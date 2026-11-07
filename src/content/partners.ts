/**
 * Sponsors, prizes and perks — from the SWC pitch (references/pitch/event-data-from-pitch.ts).
 *
 * PUBLIC-DISPLAY GATE (brief §9): nothing here appears on the site until its
 * `cleared` flag is true, meaning the partner has given written OK to show
 * their name, logo AND the stated value. Expected-but-unconfirmed monetary
 * sponsors are deliberately not listed at all.
 *
 * To reveal a partner: set `cleared: true` (and add `logo` if you have one).
 */

export interface Partner {
  name: string
  field: string
  offer: string
  cleared: boolean
  /** Path under /public, e.g. '/partners/openai.svg'. Optional. */
  logo?: string
}

export const CREDIT_PARTNERS: Partner[] = [
  { name: 'OpenAI', field: 'ChatGPT', offer: 'ChatGPT Plus for every Grand Finale participant', cleared: false },
  { name: 'ElevenLabs', field: 'Voice AI', offer: '₹20 lakh worth of credits', cleared: false },
  { name: 'n8n', field: 'Workflow automation', offer: '₹15 lakh worth of credits', cleared: false },
  { name: 'TrainSec', field: 'Cybersecurity training', offer: '~₹10 lakh of cybersecurity courses for winners', cleared: false },
  { name: 'CodeCrafters', field: 'Developer learning', offer: '₹3.5 lakh worth of credits', cleared: false },
  { name: 'XYZ Domains', field: 'Domains', offer: '$5,000 worth of credits', cleared: false },
  { name: 'Domele Domains', field: 'Domains', offer: '$2,000 worth of credits', cleared: false },
  { name: 'MongoDB', field: 'Developer data platform', offer: 'Premium-tier database access for all participants', cleared: false },
  { name: 'DeepOcean', field: 'Technology platform', offer: '3 months of platform access for all participants', cleared: false },
]

export const INTERNSHIP_PARTNERS: Partner[] = [
  { name: 'Skillmate', field: 'Cybersecurity · Chennai', offer: 'Internship opportunities', cleared: false },
  { name: 'Relevance', field: 'AI · Chennai', offer: 'Internship opportunities', cleared: false },
  { name: 'Monolith Solutions', field: 'Cybersecurity', offer: 'Internship opportunities', cleared: false },
  { name: 'Arpina Solutions', field: 'Health tech', offer: 'Internship opportunities', cleared: false },
  { name: 'Healthmate AI', field: 'Health tech · AI/ML', offer: 'Internship opportunities', cleared: false },
  { name: 'D Square Cyber Labs', field: 'Fintech', offer: 'Internship opportunities', cleared: false },
]

export const HARDWARE_PARTNERS: Partner[] = [
  { name: 'Logitech', field: 'Hardware', offer: 'Keyboards and mice as prizes', cleared: false },
]

export const GOODIES_PARTNERS: Partner[] = [
  { name: 'Unstop', field: 'Competitions platform', offer: 'Stickers, T-shirts, notebooks and merch', cleared: false },
  { name: 'Farmly', field: 'Snacks partner', offer: 'Snacks for participants', cleared: false },
]

/** Confirmed monetary sponsors only. */
export const MONETARY_PARTNERS: Partner[] = [
  { name: 'Spicy Samayal', field: 'Startup', offer: 'Monetary sponsor', cleared: false },
]

/** Headline value claim. Needs every contributing partner's OK on stated values. */
export const CREDITS_HEADLINE = { value: '₹1 crore+', label: 'in credits and perks', cleared: false }

/** The prize vault: one drawer per category. A drawer opens only if it has cleared partners. */
export const VAULT = [
  { id: 'credits', code: 'V-01', title: 'Tech credits', partners: CREDIT_PARTNERS },
  { id: 'internships', code: 'V-02', title: 'Internships', partners: INTERNSHIP_PARTNERS },
  { id: 'hardware', code: 'V-03', title: 'Hardware', partners: HARDWARE_PARTNERS },
  { id: 'goodies', code: 'V-04', title: 'Goodies', partners: GOODIES_PARTNERS },
]

const all = [...CREDIT_PARTNERS, ...INTERNSHIP_PARTNERS, ...HARDWARE_PARTNERS, ...GOODIES_PARTNERS, ...MONETARY_PARTNERS]
export const clearedPartners = all.filter((p) => p.cleared)

/** Empty logo slots shown while the sponsor wall is still classified. */
export const SPONSOR_PLACEHOLDER_SLOTS = 8
