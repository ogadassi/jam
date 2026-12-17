import { Link, NavLink, useLocation } from 'react-router'
import { getCurrentUser } from '../data'
import { glassEdge } from '../glassEdge'
import { useLanguage } from '../language'
import styles from './Header.module.css'
import { MoreMenu } from './MoreMenu'

export function Header() {
  const { texts } = useLanguage()
  const isFeed = useLocation().pathname === '/'
  // The word jam, where the dot of the j is a guitar pick. The shapes are drawn, so the name is read from the label.
  const logo = (
    <Link to="/" className={styles.logo} aria-label="Jam">
      <svg viewBox="-8.0 10.5 193.5 109.5" aria-hidden="true">
        <path d="M-4.3 119Q-5.4 119 -6.2 118.2Q-7 117.4 -7 116.3V104.2Q-7 103.1 -6.2 102.3Q-5.4 101.5 -4.3 101.5H1.5Q3 101.5 4 100.9Q4.9 100.3 5.4 99.2Q5.8 98 5.8 96.5V50.7Q5.8 49.6 6.6 48.8Q7.4 48 8.5 48H27.3Q28.4 48 29.2 48.8Q30 49.6 30 50.7V97.1Q30 104.6 26.6 109.4Q23.3 114.3 17.6 116.7Q11.8 119 4.5 119ZM53.6 101Q47.9 101 43.5 98.9Q39.1 96.8 36.7 93.2Q34.2 89.6 34.2 85.1Q34.2 77.8 40.2 73.7Q46.1 69.5 56.1 67.8L66.7 66.1V66Q66.7 63.4 66.2 62.2Q65.8 61 63.7 61Q62.3 61 61.5 61.5Q60.6 62.1 59.6 63.1Q58.5 64.2 56.8 64.2H39.8Q38.8 64.2 38.1 63.6Q37.5 63 37.6 62Q37.7 60.1 39.2 57.5Q40.7 55 43.9 52.6Q47 50.2 52 48.6Q56.9 47 63.9 47Q70.7 47 75.8 48.5Q80.8 49.9 84.1 52.6Q87.4 55.4 89.1 59.5Q90.7 63.5 90.7 68.6V97.3Q90.7 98.4 89.9 99.2Q89.1 100 88 100H70.5Q69.4 100 68.6 99.2Q67.8 98.4 67.8 97.3V94.5Q66.4 96.5 64.2 98Q62.1 99.4 59.4 100.2Q56.7 101 53.6 101ZM60.5 86.2Q62.5 86.2 64 85.4Q65.4 84.6 66.2 82.8Q67 81.1 67 78.5V78.4L61.1 79.7Q58.5 80.3 57.6 81.3Q56.7 82.3 56.7 83.4Q56.7 84.1 57.2 84.8Q57.6 85.4 58.5 85.8Q59.3 86.2 60.5 86.2ZM99.9 100Q98.8 100 98 99.2Q97.2 98.4 97.2 97.3V50.7Q97.2 49.6 98 48.8Q98.8 48 99.9 48H116.4Q117.5 48 118.3 48.8Q119.1 49.6 119.1 50.7V54Q120.8 51.7 124.5 49.4Q128.1 47.2 133 47Q144.8 46.6 148.8 55.2Q151.1 51.7 155.3 49.3Q159.5 47 164.1 47Q169.2 47 173.3 49.3Q177.5 51.6 180 56.5Q182.5 61.4 182.5 69.3V97.3Q182.5 98.4 181.7 99.2Q180.9 100 179.8 100H162.2Q161.1 100 160.3 99.2Q159.5 98.4 159.5 97.3V69.8Q159.5 68.2 159 67.1Q158.5 66 157.7 65.5Q156.8 64.9 155.5 64.9Q154.3 64.9 153.4 65.5Q152.5 66 152.1 67.1Q151.6 68.2 151.6 69.8V97.3Q151.6 98.4 150.8 99.2Q150 100 148.9 100H131.3Q130.2 100 129.4 99.2Q128.6 98.4 128.6 97.3V69.8Q128.6 68.2 128.1 67.1Q127.6 66 126.8 65.5Q125.9 64.9 124.6 64.9Q123.4 64.9 122.5 65.5Q121.6 66.1 121.1 67.2Q120.6 68.2 120.6 69.8V97.3Q120.6 98.4 119.8 99.2Q119 100 117.9 100Z" />
        <path className={styles.pick} transform="rotate(-10 18.7 26.8)" d="M18.7 41.9 C14.7 38.3 5.7 27.3 6.2 19.6 C7 13 13.2 13.5 18.7 13.5 C24.2 13.5 30.5 13 31.2 19.6 C31.7 27.3 22.7 38.3 18.7 41.9Z" />
      </svg>
    </Link>
  )

  return (
    <header ref={glassEdge} className={styles.header}>
      {isFeed ? <h1>{logo}</h1> : logo}
      <nav className={styles.nav} aria-label={texts.mainNavigation}>
        <NavLink to="/" end>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 11 12 4l8 7v9h-5.5v-6h-5v6H4z" />
          </svg>
          <span>{texts.feed}</span>
        </NavLink>
        <NavLink to={`/users/${getCurrentUser().id}`} end>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8.2" r="4" />
            <path d="M4.5 20.5c.6-4 3.6-6 7.5-6s6.9 2 7.5 6" />
          </svg>
          <span>{texts.myProfile}</span>
        </NavLink>
      </nav>
      <div className={styles.settings}>
        <MoreMenu />
      </div>
    </header>
  )
}
