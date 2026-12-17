/**
 * The direction of text that a user wrote. Text with any Hebrew or Arabic letter is right to left.
 * Text without letters has no direction of its own, and follows the interface.
 * `dir="auto"` is not used, because it turns a Hebrew post that starts with an English word left to right.
 */
export function textDirection(text: string): 'rtl' | 'ltr' | undefined {
  if (/[\p{Script=Hebrew}\p{Script=Arabic}]/u.test(text)) return 'rtl'
  return /\p{Letter}/u.test(text) ? 'ltr' : undefined
}

/**
 * The language of text that a user wrote, so that a screen reader reads it with the right voice: Hebrew, Arabic,
 * or English for Latin letters. Stage 1 knows only these languages, and leaves other text unmarked.
 */
export function textLanguage(text: string): 'he' | 'ar' | 'en' | undefined {
  if (/\p{Script=Hebrew}/u.test(text)) return 'he'
  if (/\p{Script=Arabic}/u.test(text)) return 'ar'
  return /\p{Script=Latin}/u.test(text) ? 'en' : undefined
}

/** The direction and the language of text that a user wrote, for the element that holds it. */
export function ownText(text: string) {
  return { dir: textDirection(text), lang: textLanguage(text) }
}
