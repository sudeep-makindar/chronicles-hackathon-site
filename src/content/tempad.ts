/**
 * TemPad easter egg in the footer. Codes are case- and space-insensitive.
 * Flavour only.
 */
export const TEMPAD = {
  label: 'Enter TemPad code',
  denied: { title: 'Access denied', body: "I don't think you know the password, hon." },
  codes: {
    FORALLTIME: { title: 'Access granted', body: 'For all time. Always. Welcome to the Chronicles Division, Variant.' },
    SACREDTIMELINE: { title: 'Timeline restored', body: 'One Multiverse. Infinite Possibilities. You found the Sacred Timeline.' },
    MISSMINUTES: { title: 'Well, hi there!', body: "You know my name? Now that's what I call a loyal Variant." },
  } as Record<string, { title: string; body: string }>,
}
