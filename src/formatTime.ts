import type { Language } from './language'
import { texts } from './texts'

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

const options = { day: 'numeric', month: 'long', year: 'numeric' } as const
const dates = { en: new Intl.DateTimeFormat('en-GB', options), he: new Intl.DateTimeFormat('he', options) }

/** Relative time up to 7 days, and a date after that. */
export function formatTime(iso: string, language: Language): string {
  const { now, minutesAgo, hoursAgo, daysAgo } = texts[language]
  const then = new Date(iso)
  const passed = Date.now() - then.getTime()

  if (passed < MINUTE) return now
  if (passed < HOUR) return minutesAgo(Math.floor(passed / MINUTE))
  if (passed < DAY) return hoursAgo(Math.floor(passed / HOUR))
  if (passed <= 7 * DAY) return daysAgo(Math.floor(passed / DAY))
  return dates[language].format(then)
}
