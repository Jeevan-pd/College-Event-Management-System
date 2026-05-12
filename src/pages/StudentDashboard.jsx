import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Layout from '../components/Layout'
import { studentDashboard } from '../services/events'
import styles from '../styles/Dashboard.module.css'

export default function StudentDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await studentDashboard()
        setStats(res.stats)
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load dashboard')
      }
    })()
  }, [])

  return (
    <Layout withSidebar>
      <div className={styles.header}>
        <h2 className={styles.h2}>Student Dashboard</h2>
        <p className={styles.p}>Your event activity at a glance.</p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.label}>Total Events</div>
          <div className={styles.value}>{stats?.total_events ?? '—'}</div>
        </div>
        <div className={styles.card}>
          <div className={styles.label}>My Registrations</div>
          <div className={styles.value}>{stats?.my_registrations ?? '—'}</div>
        </div>
      </div>
    </Layout>
  )
}

