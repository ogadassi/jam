import { useSyncExternalStore } from 'react'
import { readStored, writeStored } from './storage'
import { texts } from './texts'

export type Language = keyof typeof texts

// index.html uses the same key and the same rule before the app loads.
const STORAGE_KEY = 'jam.language'

let language: Language = readStored(STORAGE_KEY) === 'he' ? 'he' : 'en'
const listeners = new Set<() => void>()

/** The language of the interface, with its texts. It is English until the visitor switches it. */
export function useLanguage() {
  const current = useSyncExternalStore(subscribe, () => language)
  return { language: current, texts: texts[current] }
}

export function setLanguage(next: Language): void {
  language = next
  writeStored(STORAGE_KEY, next)
  document.documentElement.lang = next
  document.documentElement.dir = next === 'he' ? 'rtl' : 'ltr'
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
