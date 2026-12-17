import { Link } from 'react-router'
import { getOtherUsers } from '../data'
import { glassEdge } from '../glassEdge'
import { Avatar } from './Avatar'
import styles from './UserList.module.css'

export function UserList() {
  return (
    <aside ref={glassEdge} className={styles.panel} aria-labelledby="user-list-title">
      <h2 id="user-list-title" className={styles.title}>
        מוזיקאים בג׳אם
      </h2>
      <ul className={styles.list}>
        {getOtherUsers().map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`} className={styles.user}>
              <Avatar user={user} />
              <span>
                <span className={styles.name}>{user.name}</span>
                <span className={styles.details}>
                  {user.instrument}, {user.city}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
