import { Link } from 'react-router'
import { getOtherUsers } from '../data'
import { glassEdge } from '../glassEdge'
import { ownText } from '../textDirection'
import { useLanguage } from '../language'
import { Avatar } from './Avatar'
import styles from './UserList.module.css'

export function UserList() {
  const { texts } = useLanguage()

  return (
    <aside ref={glassEdge} className={styles.panel} aria-labelledby="user-list-title">
      <h2 id="user-list-title" className={styles.title}>
        {texts.musicians}
      </h2>
      <ul className={styles.list}>
        {getOtherUsers().map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`} className={styles.user}>
              <Avatar user={user} />
              <span>
                <span className={styles.name}>
                  <bdi {...ownText(user.name)}>{user.name}</bdi>
                </span>
                <span className={styles.details}>
                  <bdi {...ownText(`${user.instrument}, ${user.city}`)}>
                    {user.instrument}, {user.city}
                  </bdi>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  )
}
