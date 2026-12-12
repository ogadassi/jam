import { Link, useParams } from 'react-router'
import { CommentItem } from '../components/CommentItem'
import { PostItem } from '../components/PostItem'
import { getComments, getPost } from '../data'
import { NotFoundScreen } from './NotFoundScreen'
import styles from './PostScreen.module.css'
import screenStyles from './Screen.module.css'

export function PostScreen() {
  const post = getPost(useParams().postId!)
  if (!post) return <NotFoundScreen />

  const comments = getComments(post.id)

  return (
    <>
      <Link to="/" className={screenStyles.link}>
        חזרה לפיד
      </Link>
      <h1 className={screenStyles.hidden}>פוסט של {post.author.name}</h1>
      <PostItem key={post.id} post={post} linksToPost={false} />
      <section className={styles.comments}>
        <h2 className={screenStyles.sectionTitle}>תגובות</h2>
        {comments.length === 0 ? (
          <p>אין תגובות עדיין.</p>
        ) : (
          <ul className={styles.list}>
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
