/**
 * Miss Minutes' lines. Short, helpful, a little sassy. Flavour only: never
 * put a fact here that isn't also in event.ts / schedule.ts.
 */

export const MASCOT = {
  name: 'Miss Minutes',
  role: 'Chronicles Division · Orientation clerk',
}

export const MASCOT_LINES = {
  greet: [
    'Well hi there! Welcome to Chronicles, sugar.',
    "Oh! A new Variant. Don't worry, processing only takes a minute.",
  ],
  register: ['Ooh, ready to report for processing? I like you already.'],
  countdown: ['Every second counts, hon. Literally. I counted.'],
  about: ["Here's the origin file. Light reading for a Variant like you."],
  multiverse: ['Keep scrolling, sugar. Watch the timelines branch!', 'Top 5 only. The rest? Pruned. Nothing personal.'],
  join: ['Your college could be the next timeline. Just sayin’.'],
  schedule: ['Mark your calendar. The Timekeepers hate tardiness.'],
  caseFiles: ["Case files! Don't peek now, they're still classified."],
  prizes: ["The vault's sealed till our allies sign off. Even I can't peek, hon."],
  jury: ["Sixteen judges. Three of 'em from other timelines entirely."],
  sponsors: ['Our allies are still being declassified, sugar. Stay tuned.'],
  faq: ['Questions? I have answers. Most of them.'],
  pending: ["That one's pending temporal clearance. Patience, sugar."],
  pruned: ["Oops. Looks like this page got pruned. Let's get you back."],
  locked: ["I don't think you know the password, hon."],
}

/** Sections where the floating guide shows up, and what she says there. */
export const GUIDE_STOPS = [
  { id: 'about', lines: MASCOT_LINES.about, pose: 'point' as const },
  { id: 'multiverse', lines: MASCOT_LINES.multiverse, pose: 'wave' as const },
  { id: 'join', lines: MASCOT_LINES.join, pose: 'point' as const },
  { id: 'schedule', lines: MASCOT_LINES.schedule, pose: 'idle' as const },
  { id: 'tracks', lines: MASCOT_LINES.caseFiles, pose: 'shrug' as const },
  { id: 'prizes', lines: MASCOT_LINES.prizes, pose: 'point' as const },
  { id: 'jury', lines: MASCOT_LINES.jury, pose: 'wave' as const },
  { id: 'sponsors', lines: MASCOT_LINES.sponsors, pose: 'idle' as const },
]

export const MASCOT_MUTED_KEY = 'chr-mm-muted'
