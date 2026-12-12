import { useState } from 'react'
import { PostForm } from '../components/PostForm'
import { PostList } from '../components/PostList'
import { getFeed } from '../data'

export function FeedScreen() {
  const [posts, setPosts] = useState(getFeed)

  return (
    <>
      <PostForm onPublish={() => setPosts(getFeed())} />
      <PostList posts={posts} emptyMessage="עדיין אין כאן פוסטים. אפשר להיות הראשונים." />
    </>
  )
}
