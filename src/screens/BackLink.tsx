import { Link } from 'react-router'
import styles from './Screen.module.css'

export function BackLink() {
  return (
    <Link to="/" className={styles.link}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
      חזרה לפיד
    </Link>
  )
}
