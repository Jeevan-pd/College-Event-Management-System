import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import Layout from '../components/Layout'
import { createEvent, deleteEvent, fetchEvents, updateEvent } from '../services/events'
import styles from '../styles/AdminEvents.module.css'

const emptyForm = {
  title: '',
  description: '',
  category: '',
  venue: '',
  event_date: '',
  start_time: '',
  end_time: '',
  capacity: 50,
}

export default function AdminEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)

  const isEditing = useMemo(() => Boolean(editingId), [editingId])

  async function load() {
    setLoading(true)
    try {
      const res = await fetchEvents()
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

  function startEdit(e) {
    setEditingId(e.event_id)
    setForm({
      title: e.title || '',
      description: e.description || '',
      category: e.category || '',
      venue: e.venue || '',
      event_date: e.event_date || '',
      start_time: String(e.start_time || '').slice(0, 5),
      end_time: String(e.end_time || '').slice(0, 5),
      capacity: Number(e.capacity || 0),
    })
  }

  function reset() {
    setEditingId(null)
    setForm(emptyForm)
  }

  function validate() {
    if (!form.title.trim()) return 'Title is required'
    if (!form.description.trim()) return 'Description is required'
    if (!form.category.trim()) return 'Category is required'
    if (!form.venue.trim()) return 'Venue is required'
    if (!form.event_date) return 'Event date is required'
    if (!form.start_time) return 'Start time is required'
    if (!form.end_time) return 'End time is required'
    if (!Number(form.capacity) || Number(form.capacity) <= 0) return 'Capacity must be > 0'
    return ''
  }

  async function onSubmit(e) {
    e.preventDefault()
    const msg = validate()
    if (msg) return toast.error(msg)
    setSaving(true)
    try {
      if (isEditing) {
        const res = await updateEvent(editingId, { ...form, capacity: Number(form.capacity) })
        if (!res.ok) return toast.error(res.message || 'Update failed')
        toast.success(res.message || 'Updated')
      } else {
        const res = await createEvent({ ...form, capacity: Number(form.capacity) })
        if (!res.ok) return toast.error(res.message || 'Create failed')
        toast.success(res.message || 'Created')
      }
      reset()
      await load()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Server error')
    } finally {
      setSaving(false)
    }
  }

  async function onDelete(eventId) {
    if (!confirm('Delete this event?')) return
    try {
      const res = await deleteEvent(eventId)
      if (!res.ok) return toast.error(res.message || 'Delete failed')
      toast.success(res.message || 'Deleted')
      await load()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Server error')
    }
  }

  return (
    <Layout withSidebar>
      <div className={styles.grid}>
        <section className={styles.panel}>
          <h2 className={styles.h2}>{isEditing ? 'Update Event' : 'Create Event'}</h2>
          <form className={styles.form} onSubmit={onSubmit}>
            <label className={styles.label}>
              Title
              <input
                className={styles.input}
                value={form.title}
                onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
              />
            </label>

            <label className={styles.label}>
              Description
              <textarea
                className={styles.textarea}
                rows={4}
                value={form.description}
                onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
              />
            </label>

            <div className={styles.row2}>
              <label className={styles.label}>
                Category
                <input
                  className={styles.input}
                  value={form.category}
                  onChange={(e) => setForm((s) => ({ ...s, category: e.target.value }))}
                />
              </label>
              <label className={styles.label}>
                Venue
                <input
                  className={styles.input}
                  value={form.venue}
                  onChange={(e) => setForm((s) => ({ ...s, venue: e.target.value }))}
                />
              </label>
            </div>

            <div className={styles.row3}>
              <label className={styles.label}>
                Date
                <input
                  className={styles.input}
                  type="date"
                  value={form.event_date}
                  onChange={(e) => setForm((s) => ({ ...s, event_date: e.target.value }))}
                />
              </label>
              <label className={styles.label}>
                Start
                <input
                  className={styles.input}
                  type="time"
                  value={form.start_time}
                  onChange={(e) => setForm((s) => ({ ...s, start_time: e.target.value }))}
                />
              </label>
              <label className={styles.label}>
                End
                <input
                  className={styles.input}
                  type="time"
                  value={form.end_time}
                  onChange={(e) => setForm((s) => ({ ...s, end_time: e.target.value }))}
                />
              </label>
            </div>

            <label className={styles.label}>
              Capacity
              <input
                className={styles.input}
                type="number"
                min="1"
                value={form.capacity}
                onChange={(e) => setForm((s) => ({ ...s, capacity: e.target.value }))}
              />
            </label>

            <div className={styles.actions}>
              <button className={styles.primary} disabled={saving} type="submit">
                {saving ? 'Saving...' : isEditing ? 'Update' : 'Create'}
              </button>
              {isEditing ? (
                <button className={styles.ghost} type="button" onClick={reset}>
                  Cancel
                </button>
              ) : null}
            </div>
          </form>
        </section>

        <section className={styles.panel}>
          <h2 className={styles.h2}>All Events</h2>
          {loading ? (
            <div className={styles.loading}>Loading...</div>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Date</th>
                    <th>Venue</th>
                    <th>Capacity</th>
                    <th>Registered</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.event_id}>
                      <td>{e.title}</td>
                      <td>{e.event_date}</td>
                      <td>{e.venue}</td>
                      <td>{e.capacity}</td>
                      <td>{e.registrations_count}</td>
                      <td className={styles.tdActions}>
                        <button className={styles.small} type="button" onClick={() => startEdit(e)}>
                          Edit
                        </button>
                        <button className={styles.smallDanger} type="button" onClick={() => onDelete(e.event_id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                  {events.length === 0 ? (
                    <tr>
                      <td colSpan={6} className={styles.empty}>
                        No events found.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </Layout>
  )
}

