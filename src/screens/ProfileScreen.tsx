import { useParams } from 'react-router'
import { getUser } from '../data'
import { NotFoundScreen } from './NotFoundScreen'
import styles from './Screen.module.css'

// Placeholder. The profile is built in feature/profile-screen.
export function ProfileScreen() {
  const user = getUser(useParams().userId!)
  if (!user) return <NotFoundScreen />

  return <h1 className={styles.title}>{user.name}</h1>
}
