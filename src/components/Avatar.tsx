import type { User } from '../data'
import styles from './Avatar.module.css'

/** Always shown next to the user's name, so screen readers skip it. */
export function Avatar({ user }: { user: User }) {
  if (user.avatarUrl) {
    return <img className={styles.avatar} src={user.avatarUrl} alt="" />
  }

  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

  return (
    <span className={styles.avatar} aria-hidden="true">
      {initials}
    </span>
  )
}
