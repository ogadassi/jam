import { Link } from 'react-router'
import type { PostDetails } from '../data'
import { formatTime } from '../formatTime'
import { textDirection } from '../textDirection'
import { Avatar } from './Avatar'
import styles from './PostItem.module.css'

type Props = {
  post: PostDetails
  /** Off on the post's own screen, where a link to the post leads nowhere. */
  linksToPost?: boolean
}

export function PostItem({ post, linksToPost = true }: Props) {
  const { author } = post
  const address = `/posts/${post.id}`
  const commentCount = (
    <>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16v11H11l-5 4v-4H4z" />
      </svg>
      {post.commentCount === 1 ? 'תגובה אחת' : `${post.commentCount} תגובות`}
    </>
  )

  return (
    <article className={styles.post}>
      <div>
        <h2 className={styles.name}>
          <Link to={`/users/${author.id}`} className={styles.author}>
            <Avatar user={author} />
            <span className={styles.authorName}>{author.name}</span>
          </Link>
        </h2>
        <p className={styles.details}>
          {author.instrument}, {author.city}
          <br />
          <time dateTime={post.createdAt}>{formatTime(post.createdAt)}</time>
        </p>
      </div>
      <div>
        <p className={styles.content} dir={textDirection(post.content)}>
          {linksToPost ? <Link to={address}>{post.content}</Link> : post.content}
        </p>
        <div className={styles.counts}>
          <span className={styles.count}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20.5 4.2 12.8a4.9 4.9 0 0 1 7-6.9l.8.9.8-.9a4.9 4.9 0 0 1 7 6.9z" />
            </svg>
            {post.likeCount === 1 ? 'לייק אחד' : `${post.likeCount} לייקים`}
          </span>
          {linksToPost ? (
            <Link to={address} className={styles.count}>
              {commentCount}
            </Link>
          ) : (
            <span className={styles.count}>{commentCount}</span>
          )}
        </div>
      </div>
    </article>
  )
}
