import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Layout from '../components/Layout'
import { adminDashboard } from '../services/events'
import styles from '../styles/Dashboard.module.css'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    ;(async () => {
      try {
        const res = await adminDashboard()
        setStats(res.stats)
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load dashboard')
      }
    })()
  }, [])

  return (
    <Layout withSidebar>
      <div className={styles.header}>
        <h2 className={styles.h2}>Admin Dashboard</h2>
        <p className={styles.p}>Overview of events and participants.</p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.label}>Total Events</div>
          <div className={styles.value}>{stats?.total_events ?? '—'}</div>
        </div>
        <div className={styles.card}>
          <div className={styles.label}>Total Participants</div>
          <div className={styles.value}>{stats?.total_participants ?? '—'}</div>
        </div>
        <div className={styles.card}>
          <div className={styles.label}>Total Students</div>
          <div className={styles.value}>{stats?.total_students ?? '—'}</div>
        </div>
      </div>
    </Layout>
  )
}

