import { useEffect, useState } from 'react'
import { readStored, writeStored } from '../storage'

export type Theme = 'light' | 'dark'

// index.html uses the same key and the same rule before the app loads.
const STORAGE_KEY = 'jam.theme'
const deviceIsDark = window.matchMedia('(prefers-color-scheme: dark)')

function readChoice(): Theme | null {
  const stored = readStored(STORAGE_KEY)
  return stored === 'light' || stored === 'dark' ? stored : null
}

/** Follows the device until the user chooses a mode. */
export function useTheme() {
  const [choice, setChoice] = useState(readChoice)
  const [deviceTheme, setDeviceTheme] = useState<Theme>(deviceIsDark.matches ? 'dark' : 'light')
  const theme = choice ?? deviceTheme

  useEffect(() => {
    const onChange = (event: MediaQueryListEvent) => setDeviceTheme(event.matches ? 'dark' : 'light')
    deviceIsDark.addEventListener('change', onChange)
    return () => deviceIsDark.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setChoice(next)
    writeStored(STORAGE_KEY, next)
  }

  return { theme, toggleTheme }
}
