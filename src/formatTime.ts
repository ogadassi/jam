const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

const date = new Intl.DateTimeFormat('he', { day: 'numeric', month: 'long', year: 'numeric' })

/** Relative time up to 7 days, and a date after that. */
export function formatTime(iso: string): string {
  const then = new Date(iso)
  const passed = Date.now() - then.getTime()

  if (passed < MINUTE) return 'עכשיו'
  if (passed < HOUR) return ago(passed / MINUTE, 'דקה', 'שתי דקות', 'דקות')
  if (passed < DAY) return ago(passed / HOUR, 'שעה', 'שעתיים', 'שעות')
  if (passed <= 7 * DAY) return ago(passed / DAY, 'יום', 'יומיים', 'ימים')
  return date.format(then)
}

// Intl.RelativeTimeFormat is not used, because in Hebrew it returns text such as "לפני שעתיים (2)".
function ago(amount: number, one: string, two: string, many: string): string {
  const whole = Math.floor(amount)
  if (whole === 1) return `לפני ${one}`
  if (whole === 2) return `לפני ${two}`
  return `לפני ${whole} ${many}`
}
