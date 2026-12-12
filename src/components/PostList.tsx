import type { PostDetails } from '../data'
import { PostItem } from './PostItem'
import styles from './PostList.module.css'

type Props = {
  posts: PostDetails[]
  emptyMessage: string
}

export function PostList({ posts, emptyMessage }: Props) {
  if (posts.length === 0) return <p className={styles.empty}>{emptyMessage}</p>

  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.id}>
          <PostItem post={post} />
        </li>
      ))}
    </ul>
  )
}
