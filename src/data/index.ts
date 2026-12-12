// The only way for screens and components to get data.
// Stage 2 replaces what is behind these functions with the server.

import { comments, currentUserId, likes, posts, users } from './mockData'
import type { Post, PostDetails, User } from './types'

export type { Comment, Like, Post, PostDetails, User } from './types'

export function getCurrentUser(): User {
  return getUser(currentUserId)!
}

export function getUser(id: User['id']): User | undefined {
  return users.find((user) => user.id === id)
}

export function getPost(id: Post['id']): Post | undefined {
  return posts.find((post) => post.id === id)
}

/** All posts, newest first. */
export function getFeed(): PostDetails[] {
  return posts.map(withDetails).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

function withDetails(post: Post): PostDetails {
  return {
    ...post,
    author: getUser(post.authorId)!,
    likeCount: likes.filter((like) => like.postId === post.id).length,
    commentCount: comments.filter((comment) => comment.postId === post.id).length,
  }
}
