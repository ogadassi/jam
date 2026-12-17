// The only way for screens and components to get data.
// Stage 2 replaces what is behind these functions with the server.

import { comments, currentUserId, posts, users } from './mockData'
import { getLikes } from './myLikes'
import { getNewPosts } from './newPosts'
import type { CommentDetails, Post, PostDetails, User } from './types'

export { setLiked } from './myLikes'
export { addPost, isBlank, MAX_POST_LENGTH, postLength } from './newPosts'
export type { CommentDetails, PostDetails, User } from './types'

export function getCurrentUser(): User {
  return getUser(currentUserId)!
}

export function getUser(id: User['id']): User | undefined {
  return users.find((user) => user.id === id)
}

/** All users except the current one. */
export function getOtherUsers(): User[] {
  return users.filter((user) => user.id !== currentUserId)
}

export function getPost(id: Post['id']): PostDetails | undefined {
  const post = allPosts().find((post) => post.id === id)
  return post && withDetails(post)
}

/** All posts, newest first. */
export function getFeed(): PostDetails[] {
  return allPosts()
    .map(withDetails)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

/** The posts of one user, newest first. */
export function getPostsByUser(userId: User['id']): PostDetails[] {
  return getFeed().filter((post) => post.authorId === userId)
}

/** The comments on a post, oldest first. */
export function getComments(postId: Post['id']): CommentDetails[] {
  return comments
    .filter((comment) => comment.postId === postId)
    .map((comment) => ({ ...comment, author: getUser(comment.authorId)! }))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

function allPosts(): Post[] {
  return [...posts, ...getNewPosts()]
}

function withDetails(post: Post): PostDetails {
  const likes = getLikes().filter((like) => like.postId === post.id)
  return {
    ...post,
    author: getUser(post.authorId)!,
    likeCount: likes.length,
    likedByMe: likes.some((like) => like.userId === currentUserId),
    commentCount: comments.filter((comment) => comment.postId === post.id).length,
  }
}
