import { Link } from 'react-router'
import type { PostDetails } from '../data'
import { formatTime } from '../formatTime'
import { textDirection } from '../textDirection'
import { Avatar } from './Avatar'
import { LikeButton } from './LikeButton'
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
      <h2>
        <Link to={`/users/${author.id}`} className={styles.author}>
          <Avatar user={author} />
          <span className={styles.authorName}>{author.name}</span>
        </Link>
      </h2>
      <p className={styles.details}>
        {author.instrument}, {author.city}{' '}
        <time className={styles.time} dateTime={post.createdAt}>
          {formatTime(post.createdAt)}
        </time>
      </p>
      <p
        className={linksToPost ? styles.content : `${styles.content} ${styles.large}`}
        dir={textDirection(post.content)}
      >
        {linksToPost ? <Link to={address}>{post.content}</Link> : post.content}
      </p>
      <div className={styles.counts}>
        <LikeButton post={post} />
        {linksToPost ? (
          <Link to={address} className={styles.count}>
            {commentCount}
          </Link>
        ) : (
          <span className={styles.count}>{commentCount}</span>
        )}
      </div>
    </article>
  )
}
