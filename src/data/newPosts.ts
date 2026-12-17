// The posts that the visitor wrote, kept in the browser until stage 2 saves them on the server.

import { readStoredList, writeStored } from '../storage'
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

/** Whether a text has nothing to see. Some characters, such as U+200B, take no space and `trim` keeps them. */
export function isBlank(content: string): boolean {
  return /^[\p{White_Space}\p{Default_Ignorable_Code_Point}\p{Control}\u2800]*$/u.test(content)
}

/** Counts code points, so that a simple emoji such as 🎸 is one character and not two. */
export function postLength(content: string): number {
  return [...content].length
}

// `npm run dev:empty` ignores saved posts, so that its Feed is always empty at the start.
function readNewPosts(): Post[] {
  if (isEmpty) return []
  return readStoredList(STORAGE_KEY)?.filter(isNewPost) ?? []
}

function isNewPost(value: unknown): value is Post {
  if (typeof value !== 'object' || value === null) return false
  const { id, authorId, content, createdAt } = value as Record<string, unknown>
  return (
    typeof id === 'string' &&
    id.startsWith('new-') &&
    authorId === currentUserId &&
    typeof content === 'string' &&
    !isBlank(content) &&
    postLength(content) <= MAX_POST_LENGTH &&
    typeof createdAt === 'string' &&
    !Number.isNaN(Date.parse(createdAt))
  )
}
