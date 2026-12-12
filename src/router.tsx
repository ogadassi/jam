import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { FeedScreen } from './screens/FeedScreen'
import { NotFoundScreen } from './screens/NotFoundScreen'
import { PostScreen } from './screens/PostScreen'
import { ProfileScreen } from './screens/ProfileScreen'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <FeedScreen /> },
      { path: '/posts/:postId', element: <PostScreen /> },
      { path: '/users/:userId', element: <ProfileScreen /> },
      { path: '*', element: <NotFoundScreen /> },
    ],
  },
])
