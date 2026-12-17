import { Link } from 'react-router'
import type { PostDetails } from '../data'
import { formatTime } from '../formatTime'
import { ownText } from '../textDirection'
import { useLanguage } from '../language'
import { Avatar } from './Avatar'
import { LikeButton } from './LikeButton'
import styles from './PostItem.module.css'
import { PostText } from './PostText'

type Props = {
  post: PostDetails
  /** Off on the post's own screen, where a link to the post leads nowhere. */
  linksToPost?: boolean
}

export function PostItem({ post, linksToPost = true }: Props) {
  const { language, texts } = useLanguage()
  const { author } = post
  const address = `/posts/${post.id}`
  const commentCount = (
    <>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16v11H11l-5 4v-4H4z" />
      </svg>
      {texts.comments(post.commentCount)}
    </>
  )

  return (
    <article className={styles.post}>
      <h2>
        <Link to={`/users/${author.id}`} className={styles.author}>
          <Avatar user={author} />
          <bdi className={styles.authorName} {...ownText(author.name)}>
            {author.name}
          </bdi>
        </Link>
      </h2>
      <p className={styles.details}>
        <bdi {...ownText(`${author.instrument}, ${author.city}`)}>
          {author.instrument}, {author.city}
        </bdi>{' '}
        <time className={styles.time} dateTime={post.createdAt}>
          {formatTime(post.createdAt, language)}
        </time>
      </p>
      <PostText post={post} address={linksToPost ? address : undefined} />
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
