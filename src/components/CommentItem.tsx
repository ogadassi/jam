import { Link } from 'react-router'
import type { CommentDetails } from '../data'
import { formatTime } from '../formatTime'
import { useLanguage } from '../language'
import { ownText } from '../textDirection'
import { Avatar } from './Avatar'
import styles from './CommentItem.module.css'

export function CommentItem({ comment }: { comment: CommentDetails }) {
  const { language } = useLanguage()
  const { author } = comment

  return (
    <article className={styles.comment}>
      <h3>
        <Link to={`/users/${author.id}`} className={styles.author}>
          <Avatar user={author} />
          <bdi className={styles.authorName} {...ownText(author.name)}>
            {author.name}
          </bdi>
        </Link>
      </h3>
      <time className={styles.time} dateTime={comment.createdAt}>
        {formatTime(comment.createdAt, language)}
      </time>
      <div className={styles.content}>
        <p {...ownText(comment.content)}>{comment.content}</p>
      </div>
    </article>
  )
}
