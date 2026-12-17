import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { PostDetails } from '../data'
import { useLanguage } from '../language'
import { ownText } from '../textDirection'
import styles from './PostText.module.css'

type Props = {
  post: PostDetails
  /** The address of the post's own screen. Without it, the full text is shown and is not a link. */
  address?: string
}

// The posts that the visitor opened. They stay open, so that the back button returns to the same place.
const openedPosts = new Set<string>()

/** The text of a post. A long text that links to the post is cut until the visitor opens the rest. */
export function PostText({ post, address }: Props) {
  const { texts } = useLanguage()
  const text = useRef<HTMLParagraphElement>(null)
  const link = useRef<HTMLAnchorElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const [isOpen, setIsOpen] = useState(() => openedPosts.has(post.id))
  const isLimited = address !== undefined && !isOpen

  // The number of lines depends on the width and on the typeface, which may load later.
  // The button is shown without a state, because a state would show it only after `ScrollRestoration`
  // returns to the saved place, and the page would then move.
  useLayoutEffect(() => {
    if (!isLimited) return

    const paragraph = text.current!
    const button = more.current!
    const measure = () => {
      button.hidden = paragraph.scrollHeight <= paragraph.clientHeight + 1
    }
    const observer = new ResizeObserver(measure)
    observer.observe(paragraph)
    document.fonts.addEventListener('loadingdone', measure)
    measure()
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', measure)
    }
  }, [isLimited, post.content])

  function open() {
    // The button disappears, so the focus moves to the text.
    link.current?.focus({ preventScroll: true })
    openedPosts.add(post.id)
    setIsOpen(true)
  }

  if (address === undefined) {
    return (
      <p className={`${styles.text} ${styles.large}`} {...ownText(post.content)}>
        {post.content}
      </p>
    )
  }

  return (
    <>
      <p
        ref={text}
        className={isLimited ? `${styles.text} ${styles.limited}` : styles.text}
        {...ownText(post.content)}
      >
        <Link ref={link} to={address}>
          {post.content}
        </Link>
      </p>
      {isLimited && (
        <button ref={more} type="button" className={styles.more} hidden onClick={open}>
          {texts.readMore}
        </button>
      )}
    </>
  )
}
