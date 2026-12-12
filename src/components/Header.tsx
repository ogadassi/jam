import { Link, NavLink, useLocation } from 'react-router'
import { getCurrentUser } from '../data'
import styles from './Header.module.css'
import { ThemeButton } from './ThemeButton'

export function Header() {
  const isFeed = useLocation().pathname === '/'
  const logo = (
    <Link to="/" className={styles.logo}>
      ג׳אם
    </Link>
  )

  return (
    <header className={isFeed ? `${styles.header} ${styles.large}` : styles.header}>
      {isFeed ? <h1 className={styles.title}>{logo}</h1> : logo}
      <div className={styles.tools}>
        <nav className={styles.nav} aria-label="ניווט ראשי">
          <NavLink to="/" end>
            פיד
          </NavLink>
          <NavLink to={`/users/${getCurrentUser().id}`} end>
            הפרופיל שלי
          </NavLink>
        </nav>
        <ThemeButton />
      </div>
    </header>
  )
}
