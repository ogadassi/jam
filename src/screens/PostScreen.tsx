import { useParams } from 'react-router'
import { getPost } from '../data'
import { NotFoundScreen } from './NotFoundScreen'
import styles from './Screen.module.css'

// Placeholder. The post is built in feature/post-screen.
export function PostScreen() {
  const post = getPost(useParams().postId!)
  if (!post) return <NotFoundScreen />

  return <h1 className={styles.title}>פוסט</h1>
}
