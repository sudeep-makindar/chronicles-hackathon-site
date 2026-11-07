/**
 * Problem-statement tracks ("case files"). The count and release date are not
 * announced yet (brief §13 Q8). Until then the section shows sealed files.
 * When tracks are released, fill TRACKS and set RELEASE.date.
 */

export interface Track {
  id: string
  code: string
  title: string
  summary: string
}

export const TRACKS: Track[] = []

export const RELEASE = {
  // TODO(organizer): e.g. '20 November 2026'
  date: null as string | null,
  sealedFiles: 3, // how many sealed folders to show while TRACKS is empty
}
