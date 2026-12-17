import { Outlet, ScrollRestoration } from 'react-router'
import { Header } from './Header'
import styles from './Layout.module.css'
import { UserList } from './UserList'
import { Wall } from './Wall'

export function Layout() {
  return (
    <>
      <Wall />
      <div className={styles.page}>
        <Header />
        <main className={styles.main}>
          <Outlet />
        </main>
        <UserList />
      </div>
      <ScrollRestoration />
    </>
  )
}
