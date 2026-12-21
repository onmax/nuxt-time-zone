const MAX_CACHED_ZONES = 1024
const validTimeZones = new Set<string>()

export function parseTimeZone(value: unknown): string | null {
  // Reject non-strings before Intl coerces them.
  if (typeof value !== 'string' || !value) return null
  if (validTimeZones.has(value)) return value
  try {
    Intl.DateTimeFormat(undefined, { timeZone: value })
    if (validTimeZones.size < MAX_CACHED_ZONES) validTimeZones.add(value)
    return value
  } catch {
    return null
  }
}

export const STATE_KEY = 'nuxt-time-zone'
