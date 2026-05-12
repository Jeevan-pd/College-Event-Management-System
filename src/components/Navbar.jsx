import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/Navbar.module.css'

export default function Navbar() {
  const { isAuthed, user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className={styles.nav}>
      <div className={styles.left}>
        <button
          className={styles.brand}
          type="button"
          onClick={() => navigate('/')}
        >
          College EMS
        </button>
      </div>

      <nav className={styles.right}>
        <Link className={styles.link} to="/events">
          Events
        </Link>
        {!isAuthed ? (
          <>
            <Link className={styles.link} to="/login">
              Login
            </Link>
            <Link className={styles.primary} to="/register">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className={styles.user}>
              {user?.role === 'admin' ? 'Admin' : 'Student'}: {user?.name}
            </span>
            <button className={styles.ghost} type="button" onClick={() => { logout(); navigate('/login') }}>
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  )
}

