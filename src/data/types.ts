/** A musician or a band. */
export type User = {
  id: string
  name: string
  bio: string
  instrument: string
  city: string
  avatarUrl?: string
}

export type Post = {
  id: string
  authorId: User['id']
  content: string
  /** ISO 8601 */
  createdAt: string
}

export type Comment = {
  id: string
  postId: Post['id']
  authorId: User['id']
  content: string
  /** ISO 8601 */
  createdAt: string
}

/** One per user per post. */
export type Like = {
  userId: User['id']
  postId: Post['id']
  /** ISO 8601 */
  createdAt: string
}

/** A post with everything that a screen shows about it. */
export type PostDetails = Post & {
  author: User
  likeCount: number
  likedByMe: boolean
  commentCount: number
}

/** A comment with its author. */
export type CommentDetails = Comment & { author: User }
