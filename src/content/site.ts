import { EVENT } from './event'

/** Navigation, footer and legal copy. Plain labels are navigation; `themed` is flavour. */

export const NAV = [
  { href: '#about', label: 'About', themed: 'Origin file' },
  { href: '#multiverse', label: 'How it works', themed: 'The multiverse model' },
  { href: '#schedule', label: 'Schedule', themed: 'Temporal schedule' },
  { href: '#prizes', label: 'Prizes', themed: 'The vault' },
  { href: '#faq', label: 'FAQ', themed: 'Orientation' },
]

/**
 * MIC VIT Chennai's public accounts:
 * - Instagram: @mic_vitc, confirmed by the organizer 28 Oct 2026.
 * - LinkedIn: "Microsoft Innovations Club VITC", the initiative of Microsoft Learn Student Ambassadors of VIT Chennai.
 * - GitHub: org "Microsoft Innovations Club, VIT Chennai".
 */
export const CONTACT = {
  // Confirmed by the organizer, 28 Oct 2026 (OK to publish).
  email: 'mic.vit.chennai@gmail.com' as string | null,
  coordinators: [
    { name: 'Sudeep', phone: '+91 95975 45936', tel: '+919597545936' },
    { name: 'Samyak', phone: '+91 99441 45936', tel: '+919944145936' },
  ],
  instagram: 'https://www.instagram.com/mic_vitc/' as string | null,
  linkedin: 'https://www.linkedin.com/company/microsoft-innovations-club-vitc/' as string | null,
  github: 'https://github.com/micvitc' as string | null,
}

export const FOOTER = {
  organizedBy: `Organised by the ${EVENT.organizer} (${EVENT.organizerShort}), ${EVENT.host}`,
  copyright: `© ${EVENT.year} ${EVENT.name}`,
  disclaimer:
    'A student-run hackathon with a fan-made TVA theme. Not affiliated with or endorsed by Marvel Studios or Disney.',
  motto: 'For all time. Always.',
}
