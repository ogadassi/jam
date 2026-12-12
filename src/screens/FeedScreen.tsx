import { PostList } from '../components/PostList'
import { getFeed } from '../data'

export function FeedScreen() {
  return <PostList posts={getFeed()} emptyMessage="עדיין אין כאן פוסטים. אפשר להיות הראשונים." />
}
