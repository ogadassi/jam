import { Link, NavLink, useLocation } from 'react-router'
import { getCurrentUser } from '../data'
import { glassEdge } from '../glassEdge'
import styles from './Header.module.css'
import { ThemeButton } from './ThemeButton'

export function Header() {
  const isFeed = useLocation().pathname === '/'
  // Each letter has its own typeface, so the name is read from the label.
  const logo = (
    <Link to="/" className={styles.logo} aria-label="ג׳אם">
      <span>ג</span>
      <span>׳</span>
      <span>א</span>
      <span>ם</span>
    </Link>
  )

  return (
    <header ref={glassEdge} className={styles.header}>
      {isFeed ? <h1>{logo}</h1> : logo}
      <nav className={styles.nav} aria-label="ניווט ראשי">
        <NavLink to="/" end>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z" />
          </svg>
          <span>פיד</span>
        </NavLink>
        <NavLink to={`/users/${getCurrentUser().id}`} end>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8.2" r="4" />
            <path d="M4.5 20.5c.6-4 3.6-6 7.5-6s6.9 2 7.5 6" />
          </svg>
          <span>הפרופיל שלי</span>
        </NavLink>
      </nav>
      <ThemeButton />
    </header>
  )
}
