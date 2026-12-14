import { useParams } from 'react-router'
import { CommentItem } from '../components/CommentItem'
import { PostItem } from '../components/PostItem'
import { getComments, getPost } from '../data'
import { BackLink } from './BackLink'
import { NotFoundScreen } from './NotFoundScreen'
import styles from './PostScreen.module.css'
import screenStyles from './Screen.module.css'

export function PostScreen() {
  const post = getPost(useParams().postId!)
  if (!post) return <NotFoundScreen />

  const comments = getComments(post.id)

  return (
    <>
      <BackLink />
      <h1 className={screenStyles.hidden}>פוסט של {post.author.name}</h1>
      <PostItem key={post.id} post={post} linksToPost={false} />
      <section className={styles.comments}>
        <h2 className={styles.title}>תגובות</h2>
        {comments.length === 0 ? (
          <p className={styles.empty}>אין תגובות עדיין.</p>
        ) : (
          <ul>
            {comments.map((comment) => (
              <li key={comment.id}>
                <CommentItem comment={comment} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
