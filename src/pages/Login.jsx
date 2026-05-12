import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Layout from '../components/Layout'
import { adminLogin, studentLogin } from '../services/auth'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/Auth.module.css'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [role, setRole] = useState('student') // student | admin
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(() => email.trim() && password, [email, password])

  async function onSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return toast.error('Please fill all fields.')
    setLoading(true)
    try {
      const payload = { email: email.trim(), password }
      const res = role === 'admin' ? await adminLogin(payload) : await studentLogin(payload)
      if (!res.ok) return toast.error(res.message || 'Login failed')
      login({ token: res.token, user: res.user })
      toast.success(res.message || 'Logged in')
      navigate(role === 'admin' ? '/admin' : '/student')
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Server error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className={styles.wrap}>
        <form className={styles.card} onSubmit={onSubmit}>
          <h2 className={styles.title}>Login</h2>

          <div className={styles.toggleRow}>
            <button
              type="button"
              className={role === 'student' ? styles.toggleActive : styles.toggle}
              onClick={() => setRole('student')}
            >
              Student
            </button>
            <button
              type="button"
              className={role === 'admin' ? styles.toggleActive : styles.toggle}
              onClick={() => setRole('admin')}
            >
              Admin
            </button>
          </div>

          <label className={styles.label}>
            Email
            <input
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="name@example.com"
              required
            />
          </label>

          <label className={styles.label}>
            Password
            <input
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Enter password"
              required
            />
          </label>

          <button className={styles.primary} disabled={loading} type="submit">
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <div className={styles.footer}>
            {role === 'student' ? (
              <span>
                New student? <Link to="/register">Create account</Link>
              </span>
            ) : (
              <span>Admin accounts are created in MySQL `admins` table.</span>
            )}
          </div>
        </form>
      </div>
    </Layout>
  )
}

