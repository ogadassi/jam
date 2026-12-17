import { useState } from 'react'
import { setLiked, type PostDetails } from '../data'
import { useLanguage } from '../language'
import styles from './LikeButton.module.css'

export function LikeButton({ post }: { post: PostDetails }) {
  const { texts } = useLanguage()
  const [liked, setLikedHere] = useState(post.likedByMe)
  const likesOfOthers = post.likeCount - (post.likedByMe ? 1 : 0)
  const count = likesOfOthers + (liked ? 1 : 0)

  function toggle() {
    setLiked(post.id, !liked)
    setLikedHere(!liked)
  }

  return (
    <button type="button" className={styles.button} aria-pressed={liked} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5 4.2 12.8a4.9 4.9 0 0 1 7-6.9l.8.9.8-.9a4.9 4.9 0 0 1 7 6.9z" />
      </svg>
      {texts.likes(count)}
    </button>
  )
}
