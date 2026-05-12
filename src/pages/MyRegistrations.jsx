import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Layout from '../components/Layout'
import { myRegistrations } from '../services/events'
import styles from '../styles/MyRegistrations.module.css'

export default function MyRegistrations() {
  const [loading, setLoading] = useState(true)
  const [rows, setRows] = useState([])

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      try {
        const res = await myRegistrations()
        setRows(res.registrations || [])
      } catch (err) {
        toast.error(err?.response?.data?.message || 'Failed to load registrations')
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <Layout withSidebar>
      <div className={styles.header}>
        <h2 className={styles.h2}>My Registrations</h2>
        <p className={styles.p}>Events you have registered for.</p>
      </div>

      {loading ? (
        <div className={styles.loading}>Loading...</div>
      ) : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Event</th>
                <th>Category</th>
                <th>Date</th>
                <th>Time</th>
                <th>Venue</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.registration_id}>
                  <td>{r.title}</td>
                  <td>{r.category}</td>
                  <td>{r.event_date}</td>
                  <td>
                    {String(r.start_time).slice(0, 5)} - {String(r.end_time).slice(0, 5)}
                  </td>
                  <td>{r.venue}</td>
                </tr>
              ))}
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className={styles.empty}>
                    No registrations yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  )
}

