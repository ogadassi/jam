import { useParams } from 'react-router'
import { Avatar } from '../components/Avatar'
import { PostList } from '../components/PostList'
import { getPostsByUser, getUser } from '../data'
import { useLanguage } from '../language'
import { nameTypeface } from '../nameTypeface'
import { ownText, textDirection } from '../textDirection'
import { NotFoundScreen } from './NotFoundScreen'
import styles from './ProfileScreen.module.css'

export function ProfileScreen() {
  const { texts } = useLanguage()
  const user = getUser(useParams().userId!)
  if (!user) return <NotFoundScreen />

  const posts = getPostsByUser(user.id)

  return (
    <>
      <header className={styles.profile} style={nameTypeface(user.id)}>
        <div className={styles.cover} dir={textDirection(user.name)} aria-hidden="true">
          <span>{user.name.split(' ')[0]}</span>
        </div>
        <div className={styles.photo}>
          <Avatar user={user} />
        </div>
        <h1 className={styles.name} {...ownText(user.name)}>
          {user.name}
        </h1>
        <p className={styles.details} {...ownText(`${user.instrument}, ${user.city}`)}>
          {user.instrument}, {user.city}
        </p>
        <p className={styles.bio} {...ownText(user.bio)}>
          {user.bio}
        </p>
        <p className={styles.count}>{texts.posts(posts.length)}</p>
      </header>
      <PostList posts={posts} emptyMessage={texts.noPostsOnProfile} />
    </>
  )
}
