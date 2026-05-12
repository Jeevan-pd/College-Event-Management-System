import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/Sidebar.module.css'

export default function Sidebar() {
  const { role } = useAuth()

  const links =
    role === 'admin'
      ? [
          { to: '/admin', label: 'Dashboard' },
          { to: '/admin/events', label: 'Manage Events' },
        ]
      : [
          { to: '/student', label: 'Dashboard' },
          { to: '/events', label: 'All Events' },
          { to: '/student/registrations', label: 'My Registrations' },
        ]

  return (
    <aside className={styles.sidebar}>
      <div className={styles.title}>Menu</div>
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
          end
        >
          {l.label}
        </NavLink>
      ))}
    </aside>
  )
}

