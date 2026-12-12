// The likes of the current user, kept in the browser until stage 2 saves them on the server.

import { readStoredList, writeStored } from '../storage'
import { currentUserId, isEmpty, likes } from './mockData'
import type { Like, Post } from './types'

const STORAGE_KEY = 'jam.likes'

const likesOfOthers = likes.filter((like) => like.userId !== currentUserId)
let myLikes = readMyLikes() ?? likes.filter((like) => like.userId === currentUserId)
let isSaved = true

export function getLikes(): Like[] {
  return [...likesOfOthers, ...myLikes]
}

/** Likes a post as the current user, or takes the like back. */
export function setLiked(postId: Post['id'], liked: boolean): void {
  // Another tab may have changed the saved likes. After a failed save, only the likes in memory are up to date.
  const current = (isSaved && readMyLikes()) || myLikes
  const others = current.filter((like) => like.postId !== postId)
  const like = { userId: currentUserId, postId, createdAt: new Date().toISOString() }
  myLikes = liked ? [...others, like] : others
  if (!isEmpty) isSaved = writeStored(STORAGE_KEY, JSON.stringify(myLikes))
}

// `npm run dev:empty` ignores saved likes, as it ignores saved posts.
function readMyLikes(): Like[] | null {
  if (isEmpty) return null
  const stored = readStoredList(STORAGE_KEY)
  if (!stored) return null

  const saved = stored.filter(isMyLike)
  // An empty list means that every like was taken back. A list with only broken items is broken data.
  if (stored.length > 0 && saved.length === 0) return null
  // One like per post.
  return [...new Map(saved.map((like) => [like.postId, like])).values()]
}

function isMyLike(value: unknown): value is Like {
  if (typeof value !== 'object' || value === null) return false
  const { userId, postId, createdAt } = value as Record<string, unknown>
  return (
    userId === currentUserId &&
    typeof postId === 'string' &&
    typeof createdAt === 'string' &&
    !Number.isNaN(Date.parse(createdAt))
  )
}
