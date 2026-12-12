/**
 * The direction of text that a user wrote. Text is left to right only when it has English letters and no Hebrew.
 * `dir="auto"` is not used, because it turns a Hebrew post that starts with an English word left to right.
 */
export function textDirection(text: string): 'rtl' | 'ltr' {
  return /[a-z]/i.test(text) && !/[\u05d0-\u05ea]/.test(text) ? 'ltr' : 'rtl'
}
