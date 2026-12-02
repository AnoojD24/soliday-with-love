/** Studio names + Apple Maps place links. */
export const STUDIO_LOCATIONS = [
  'Woodland Hills',
  'Costa Mesa',
  'Hollywood',
] as const

export type StudioLocation = (typeof STUDIO_LOCATIONS)[number]

/** Apple Maps place links for Solidays studios. */
export const STUDIO_MAP_LINKS: Record<string, string> = {
  'Woodland Hills': 'https://maps.apple/p/6QAA7Aq8un8n~0',
  'Costa Mesa': 'https://maps.apple/p/-y..SWNZ-4Guur',
  Hollywood: 'https://maps.apple/p/c~KDaFbA78CuHY',
}

export function getStudioMapLink(location: string): string | undefined {
  return STUDIO_MAP_LINKS[location]
}
