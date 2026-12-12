import { Link } from 'react-router'
import styles from './Screen.module.css'

export function NotFoundScreen() {
  return (
    <>
      <h1 className={styles.title}>העמוד לא נמצא</h1>
      <Link to="/" className={styles.link}>
        חזרה לפיד
      </Link>
    </>
  )
}
