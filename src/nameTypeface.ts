import type { CSSProperties } from 'react'
import type { User } from './data'

// The scale makes letters of different typefaces look the same size.
const typefaces = [
  { family: 'Rubik', weight: 900, scale: 0.66 },
  { family: 'Secular One', weight: 400, scale: 0.7 },
  { family: 'Frank Ruhl Libre', weight: 900, scale: 0.74 },
  { family: 'Bona Nova', weight: 700, scale: 0.76 },
  { family: 'Suez One', weight: 400, scale: 0.7 },
  { family: 'Karantina', weight: 700, scale: 1 },
]

/** The typeface of a user's name on their profile. It is chosen by the id, so it never changes. */
export function nameTypeface(id: User['id']): CSSProperties {
  const sum = [...id].reduce((total, letter) => total + letter.charCodeAt(0), 0)
  const { family, weight, scale } = typefaces[sum % typefaces.length]
  return { '--name-family': `'${family}'`, '--name-weight': weight, '--name-scale': scale } as CSSProperties
}
