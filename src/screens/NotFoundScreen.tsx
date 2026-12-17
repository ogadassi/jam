import { BackLink } from './BackLink'
import styles from './Screen.module.css'

export function NotFoundScreen() {
  return (
    <div className={styles.panel}>
      <h1 className={styles.title}>העמוד לא נמצא</h1>
      <BackLink />
    </div>
  )
}
