import type { Flight } from '@/types'
import type { DurationFilter, TimeOfDayFilter } from '@/types'

/** Parse duration string like "2h 30m" or "0h 45m" to minutes */
export function parseDurationMinutes(duration: string): number {
  const match = duration.match(/(\d+)\s*h\s*(\d+)?\s*m?/i) || duration.match(/PT(\d+)H(\d+)?M?/i)
  if (!match) return 0
  const hours = parseInt(match[1], 10) || 0
  const mins = parseInt(match[2], 10) || 0
  return hours * 60 + mins
}

/** Get hour (0-23) from departure time string "HH:MM" */
export function getDepartureHour(departureTime: string): number {
  const part = departureTime.split(':')[0]
  const h = parseInt(part, 10)
  return Number.isNaN(h) ? 0 : Math.max(0, Math.min(23, h))
}

export function matchesDurationFilter(flight: Flight, filter: DurationFilter): boolean {
  if (filter === 'all') return true
  const mins = parseDurationMinutes(flight.duration)
  const hours = mins / 60
  switch (filter) {
    case 'under2':
      return hours < 2
    case '2to4':
      return hours >= 2 && hours <= 4
    case 'over4':
      return hours > 4
    default:
      return true
  }
}

export function matchesTimeOfDayFilter(flight: Flight, filter: TimeOfDayFilter): boolean {
  if (filter === 'all') return true
  const hour = getDepartureHour(flight.departureTime)
  switch (filter) {
    case 'morning':
      return hour >= 5 && hour < 12
    case 'afternoon':
      return hour >= 12 && hour < 18
    case 'evening':
      return hour >= 18 && hour < 21
    case 'night':
      return hour >= 21 || hour < 5
    default:
      return true
  }
}
