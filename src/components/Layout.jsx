import Navbar from './Navbar'
import Sidebar from './Sidebar'
import styles from '../styles/Layout.module.css'

export default function Layout({ children, withSidebar = false }) {
  return (
    <div className={styles.app}>
      <Navbar />
      <div className={styles.body}>
        {withSidebar ? <Sidebar /> : null}
        <main className={withSidebar ? styles.mainWithSidebar : styles.main}>
          {children}
        </main>
      </div>
    </div>
  )
}

