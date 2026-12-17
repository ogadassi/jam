import styles from './Wall.module.css'

/** The printed wall behind every screen. It is decoration, so screen readers skip it. */
export function Wall() {
  return (
    <div className={styles.wall} aria-hidden="true">
      <span className={styles.gimel}>ג</span>
      <span className={styles.geresh}>׳</span>
      <span className={styles.alef}>א</span>
      <span className={styles.mem}>ם</span>
      <img className={styles.microphone} src="/wall/microphone.webp" alt="" />
    </div>
  )
}
