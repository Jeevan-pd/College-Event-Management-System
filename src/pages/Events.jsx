import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import Layout from '../components/Layout'
import { fetchEvents, registerForEvent } from '../services/events'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/Events.module.css'

function formatDate(d) {
  return d ? new Date(d).toLocaleDateString() : ''
}

export default function Events() {
  const { isAuthed, role } = useAuth()
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)
  const [events, setEvents] = useState([])

  const filtered = useMemo(() => events, [events])

  async function load(search) {
    setLoading(true)
    try {
      const res = await fetchEvents({ q: search?.trim() || undefined })
      setEvents(res.events || [])
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load events')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function onSearch(e) {
    e.preventDefault()
    await load(q)
  }

  async function onRegister(eventId) {
    if (!isAuthed) return toast.info('Please login as Student to register.')
    if (role !== 'student') return toast.info('Only students can register.')
    try {
      const res = await registerForEvent(eventId)
      if (!res.ok) return toast.error(res.message || 'Registration failed')
      toast.success(res.message || 'Registered')
      await load(q)
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Server error')
    }
  }

  return (
    <Layout>
      <div className={styles.header}>
        <h2 className={styles.h2}>All Events</h2>
        <form className={styles.search} onSubmit={onSearch}>
          <input
            className={styles.input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title / category / venue..."
          />
          <button className={styles.btn} type="submit">
            Search
          </button>
        </form>
      </div>

      {loading ? (
        <div className={styles.loading}>Loading...</div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((e) => (
            <div key={e.event_id} className={styles.card}>
              <div className={styles.cardTop}>
                <div>
                  <div className={styles.title}>{e.title}</div>
                  <div className={styles.meta}>
                    <span>{e.category}</span>
                    <span>•</span>
                    <span>{formatDate(e.event_date)}</span>
                  </div>
                </div>
                <div className={styles.badge}>{e.spots_left} seats left</div>
              </div>
              <div className={styles.desc}>{e.description}</div>
              <div className={styles.row}>
                <div className={styles.kv}>
                  <div className={styles.k}>Venue</div>
                  <div className={styles.v}>{e.venue}</div>
                </div>
                <div className={styles.kv}>
                  <div className={styles.k}>Time</div>
                  <div className={styles.v}>
                    {String(e.start_time).slice(0, 5)} - {String(e.end_time).slice(0, 5)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className={styles.primary}
                disabled={e.spots_left <= 0}
                onClick={() => onRegister(e.event_id)}
              >
                {e.spots_left <= 0 ? 'Full' : 'Register'}
              </button>
            </div>
          ))}
          {filtered.length === 0 ? (
            <div className={styles.empty}>No events found.</div>
          ) : null}
        </div>
      )}
    </Layout>
  )
}

