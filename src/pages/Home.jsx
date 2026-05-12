import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Layout from '../components/Layout'
import styles from '../styles/Home.module.css'

export default function Home() {
  const { isAuthed, role } = useAuth()

  const dashLink = !isAuthed ? '/login' : role === 'admin' ? '/admin' : '/student'

  return (
    <Layout>
      <div className={styles.wrap}>
        <div className={styles.hero}>
          <div>
            <h1 className={styles.h1}>College Event Management System</h1>
            <p className={styles.p}>
              Create events (Admin), discover and register for events (Students), and track participants in a clean and modern dashboard.
            </p>
            <div className={styles.actions}>
              <Link className={styles.primary} to="/events">
                View Events
              </Link>
              <Link className={styles.secondary} to={dashLink}>
                Go to Dashboard
              </Link>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardTitle}>Quick Tips</div>
            <ul className={styles.ul}>
              <li>Admin can create/update/delete events.</li>
              <li>Students can register once per event.</li>
              <li>Use search to find events quickly.</li>
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  )
}

