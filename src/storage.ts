// localStorage can be blocked or full. The app must keep working without it.

export function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

/** A list that was saved as JSON, or null when it is missing or broken. Its items still have to be checked. */
export function readStoredList(key: string): unknown[] | null {
  try {
    const stored: unknown = JSON.parse(readStored(key) ?? 'null')
    return Array.isArray(stored) ? stored : null
  } catch {
    return null
  }
}

/** Returns false when the value was not saved. The change then stays in memory until the page is closed. */
export function writeStored(key: string, value: string): boolean {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}
