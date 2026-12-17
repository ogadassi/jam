import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type FocusEvent } from 'react'
import { createPortal } from 'react-dom'
import { setLanguage, useLanguage, type Language } from '../language'
import { texts as allTexts } from '../texts'
import { useTheme, type Theme } from '../theme/useTheme'
import buttonStyles from './MenuButton.module.css'
import styles from './MoreMenu.module.css'

const LANGUAGES: Language[] = ['en', 'he']
const THEMES: Theme[] = ['light', 'dark']

/**
 * The More button, and the panel with the choice of appearance and language.
 * The panel is drawn at the end of the page, so that its glass sees the wall and not only the menu.
 */
export function MoreMenu() {
  const { language, texts } = useLanguage()
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [place, setPlace] = useState<CSSProperties>({})
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  function closeToButton() {
    setIsOpen(false)
    button.current?.focus()
  }

  // The panel sits beside the button: above it on a computer, at its end on a tablet, and under it on a phone.
  // It is placed again when the language moves the menu to the other side.
  useLayoutEffect(() => {
    if (!isOpen) return
    const measure = () => setPlace(placeBeside(button.current!))
    measure()
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', measure, { passive: true })
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', measure)
    }
  }, [isOpen, language])

  // Opening moves focus to the current appearance.
  useLayoutEffect(() => {
    if (isOpen) panel.current?.querySelector<HTMLInputElement>('input:checked')?.focus()
  }, [isOpen])

  // A press outside closes it. Focus stays where the press put it.
  useEffect(() => {
    if (!isOpen) return
    const onPress = (event: PointerEvent) => {
      const target = event.target as Node
      if (!panel.current?.contains(target) && !button.current?.contains(target)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', onPress)
    return () => document.removeEventListener('pointerdown', onPress)
  }, [isOpen])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault()
      closeToButton()
      return
    }
    if (event.key !== 'Tab') return
    const inputs = [...panel.current!.querySelectorAll<HTMLInputElement>('input:checked')]
    // After a press between the choices the panel itself has focus: Tab goes to the first choice.
    if (event.target === panel.current) {
      event.preventDefault()
      if (event.shiftKey) closeToButton()
      else inputs[0]?.focus()
      return
    }
    const leaving = event.shiftKey ? event.target === inputs[0] : event.target === inputs.at(-1)
    if (leaving) {
      event.preventDefault()
      closeToButton()
    }
  }

  // Focus that moves anywhere else, such as a press on a link, also closes it.
  function onBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget as Node | null
    if (next && !panel.current?.contains(next) && !button.current?.contains(next)) setIsOpen(false)
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        className={buttonStyles.button}
        aria-label={texts.more}
        aria-expanded={isOpen}
        aria-controls="more-menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span className={buttonStyles.label}>{texts.more}</span>
      </button>
      {isOpen &&
        createPortal(
          <div
            ref={panel}
            id="more-menu"
            className={styles.panel}
            style={place}
            // A press inside the panel, between the choices, keeps focus in it, so its keys still work.
            tabIndex={-1}
            onKeyDown={onKeyDown}
            onBlur={onBlur}
          >
            <fieldset className={styles.group}>
              <legend>{texts.appearance}</legend>
              {THEMES.map((option) => (
                <label key={option} className={styles.option}>
                  <input
                    type="radio"
                    name="appearance"
                    checked={theme === option}
                    onChange={() => setTheme(option)}
                  />
                  {texts[option]}
                </label>
              ))}
            </fieldset>
            <fieldset className={styles.group}>
              <legend>{texts.language}</legend>
              {LANGUAGES.map((option) => (
                <label key={option} className={styles.option} lang={option}>
                  <input
                    type="radio"
                    name="language"
                    checked={language === option}
                    onChange={() => setLanguage(option)}
                  />
                  {allTexts[option].languageName}
                </label>
              ))}
            </fieldset>
          </div>,
          document.body,
        )}
    </>
  )
}

/** Where the panel goes, in logical distances from the edges of the window. */
function placeBeside(button: HTMLElement): CSSProperties {
  const rect = button.getBoundingClientRect()
  // The page without its scroll bar, which is what a fixed panel is placed in.
  const { clientWidth: width, clientHeight: height } = document.documentElement
  const isRtl = document.documentElement.dir === 'rtl'
  const start = isRtl ? width - rect.right : rect.left
  const end = isRtl ? rect.left : width - rect.right
  const gap = 8

  if (innerWidth >= 1140) return { insetInlineStart: start, insetBlockEnd: height - rect.top + gap }
  if (innerWidth >= 720) return { insetInlineStart: width - end + gap, insetBlockEnd: height - rect.bottom }
  return { insetInlineEnd: end, insetBlockStart: rect.bottom + gap }
}
