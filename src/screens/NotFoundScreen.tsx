import { useLanguage } from '../language'
import { BackLink } from './BackLink'
import styles from './Screen.module.css'

export function NotFoundScreen() {
  const { texts } = useLanguage()

  return (
    <div className={styles.panel}>
      <h1 className={styles.title}>{texts.pageNotFound}</h1>
      <BackLink />
    </div>
  )
}
