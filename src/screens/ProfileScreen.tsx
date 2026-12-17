import { useParams } from 'react-router'
import { Avatar } from '../components/Avatar'
import { PostList } from '../components/PostList'
import { getPostsByUser, getUser } from '../data'
import { nameTypeface } from '../nameTypeface'
import { NotFoundScreen } from './NotFoundScreen'
import styles from './ProfileScreen.module.css'

export function ProfileScreen() {
  const user = getUser(useParams().userId!)
  if (!user) return <NotFoundScreen />

  const posts = getPostsByUser(user.id)

  return (
    <>
      <header className={styles.profile} style={nameTypeface(user.id)}>
        <div className={styles.cover} aria-hidden="true">
          <span>{user.name.split(' ')[0]}</span>
        </div>
        <div className={styles.photo}>
          <Avatar user={user} />
        </div>
        <h1 className={styles.name}>{user.name}</h1>
        <p className={styles.details}>
          {user.instrument}, {user.city}
        </p>
        <p className={styles.bio}>{user.bio}</p>
        <p className={styles.count}>{posts.length === 1 ? 'פוסט אחד' : `${posts.length} פוסטים`}</p>
      </header>
      <PostList posts={posts} emptyMessage="עדיין אין פוסטים בפרופיל הזה." />
    </>
  )
}
