import { Link } from 'react-router'
import { useLanguage } from '../language'
import styles from './Screen.module.css'

export function BackLink() {
  const { texts } = useLanguage()

  return (
    <Link to="/" className={styles.link}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 12H5M11 6l-6 6 6 6" />
      </svg>
      {texts.backToFeed}
    </Link>
  )
}
