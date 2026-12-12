import { Link } from 'react-router'
import type { CommentDetails } from '../data'
import { formatTime } from '../formatTime'
import { textDirection } from '../textDirection'
import { Avatar } from './Avatar'
import styles from './CommentItem.module.css'

export function CommentItem({ comment }: { comment: CommentDetails }) {
  const { author } = comment

  return (
    <article className={styles.comment}>
      <h3 className={styles.name}>
        <Link to={`/users/${author.id}`} className={styles.author}>
          <Avatar user={author} />
          <span className={styles.authorName}>{author.name}</span>
        </Link>
      </h3>
      <time className={styles.time} dateTime={comment.createdAt}>
        {formatTime(comment.createdAt)}
      </time>
      <p className={styles.content} dir={textDirection(comment.content)}>
        {comment.content}
      </p>
    </article>
  )
}
