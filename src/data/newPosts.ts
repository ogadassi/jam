// The posts that the visitor wrote, kept in the browser until stage 2 saves them on the server.

import { readStored, writeStored } from '../storage'
import { currentUserId, isEmpty } from './mockData'
import type { Post } from './types'

const STORAGE_KEY = 'jam.posts'
export const MAX_POST_LENGTH = 500

let newPosts = readNewPosts()

export function getNewPosts(): Post[] {
  return newPosts
}

/** Publishes a post by the current user. */
export function addPost(content: string): void {
  const now = new Date()
  const post: Post = {
    id: `new-${now.getTime()}`,
    authorId: currentUserId,
    content,
    createdAt: now.toISOString(),
  }

  // Another tab may have saved posts since this one was opened.
  const fromOtherTabs = readNewPosts().filter(({ id }) => newPosts.every((known) => known.id !== id))
  newPosts = [...newPosts, ...fromOtherTabs, post]
  if (!isEmpty) writeStored(STORAGE_KEY, JSON.stringify(newPosts))
}

/** Counts code points, so that a simple emoji such as 🎸 is one character and not two. */
export function postLength(content: string): number {
  return [...content].length
}

// `npm run dev:empty` ignores saved posts, so that its Feed is always empty at the start.
function readNewPosts(): Post[] {
  if (isEmpty) return []
  try {
    const stored: unknown = JSON.parse(readStored(STORAGE_KEY) ?? '[]')
    return Array.isArray(stored) ? stored.filter(isNewPost) : []
  } catch {
    return []
  }
}

function isNewPost(value: unknown): value is Post {
  if (typeof value !== 'object' || value === null) return false
  const { id, authorId, content, createdAt } = value as Record<string, unknown>
  return (
    typeof id === 'string' &&
    id.startsWith('new-') &&
    authorId === currentUserId &&
    typeof content === 'string' &&
    content.trim() !== '' &&
    postLength(content) <= MAX_POST_LENGTH &&
    typeof createdAt === 'string' &&
    !Number.isNaN(Date.parse(createdAt))
  )
}
