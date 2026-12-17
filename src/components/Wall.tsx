import styles from './Wall.module.css'

/** The printed wall behind every screen. It is decoration, so screen readers skip it. */
export function Wall() {
  return (
    <div className={styles.wall} aria-hidden="true">
      {/* The name is read from left to right in both languages. */}
      <div dir="ltr">
        <span className={styles.j}>J</span>
        <span className={styles.a}>a</span>
        <span className={styles.m}>m</span>
      </div>
      <img className={styles.microphone} src="/wall/microphone.webp" alt="" />
    </div>
  )
}
