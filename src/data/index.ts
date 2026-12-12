// The only way for screens and components to get data.
// Stage 2 replaces what is behind these functions with the server.

import { currentUserId, posts, users } from './mockData'
import type { Post, User } from './types'

export type { Comment, Like, Post, User } from './types'

export function getCurrentUser(): User {
  return getUser(currentUserId)!
}

export function getUser(id: User['id']): User | undefined {
  return users.find((user) => user.id === id)
}

export function getPost(id: Post['id']): Post | undefined {
  return posts.find((post) => post.id === id)
}
