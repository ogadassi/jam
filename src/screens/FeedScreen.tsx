import { useState } from 'react'
import { PostForm } from '../components/PostForm'
import { PostList } from '../components/PostList'
import { getFeed } from '../data'
import { useLanguage } from '../language'

export function FeedScreen() {
  const { texts } = useLanguage()
  const [posts, setPosts] = useState(getFeed)

  return (
    <>
      <PostForm onPublish={() => setPosts(getFeed())} />
      <PostList posts={posts} emptyMessage={texts.noPosts} />
    </>
  )
}
