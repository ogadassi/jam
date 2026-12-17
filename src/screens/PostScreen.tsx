import { useParams } from 'react-router'
import { CommentItem } from '../components/CommentItem'
import { PostItem } from '../components/PostItem'
import { getComments, getPost } from '../data'
import { useLanguage } from '../language'
import { ownText } from '../textDirection'
import { BackLink } from './BackLink'
import { NotFoundScreen } from './NotFoundScreen'
import styles from './PostScreen.module.css'
import screenStyles from './Screen.module.css'

export function PostScreen() {
  const { texts } = useLanguage()
  const post = getPost(useParams().postId!)
  if (!post) return <NotFoundScreen />

  const comments = getComments(post.id)

  return (
    <>
      <BackLink />
      <h1 className={screenStyles.hidden}>
        {texts.postBy} <bdi {...ownText(post.author.name)}>{post.author.name}</bdi>
      </h1>
      <PostItem key={post.id} post={post} linksToPost={false} />
      <section className={styles.comments}>
        <h2 className={styles.title}>{texts.commentsTitle}</h2>
        {comments.length === 0 ? (
          <p className={styles.empty}>{texts.noComments}</p>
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
