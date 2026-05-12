import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Layout from '../components/Layout'
import { studentRegister } from '../services/auth'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/Auth.module.css'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('')
  const [yearOfStudy, setYearOfStudy] = useState('1')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [loading, setLoading] = useState(false)

  const canSubmit = useMemo(() => {
    if (!name.trim() || !email.trim() || !department.trim()) return false
    if (!password || password.length < 6) return false
    if (password !== confirm) return false
    return true
  }, [name, email, department, password, confirm])

  async function onSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return toast.error('Please fill all fields correctly.')
    setLoading(true)
    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        department: department.trim(),
        year_of_study: Number(yearOfStudy),
        phone: phone.trim() || undefined,
        password,
      }
      const res = await studentRegister(payload)
      if (!res.ok) return toast.error(res.message || 'Registration failed')
      login({ token: res.token, user: res.user })
      toast.success(res.message || 'Registered')
      navigate('/student')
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
          <h2 className={styles.title}>Student Registration</h2>

          <label className={styles.label}>
            Full name
            <input
              className={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your name"
              required
            />
          </label>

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

          <div className={styles.grid2}>
            <label className={styles.label}>
              Department
              <input
                className={styles.input}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                type="text"
                placeholder="CSE / ECE / ..."
                required
              />
            </label>
            <label className={styles.label}>
              Year
              <select
                className={styles.input}
                value={yearOfStudy}
                onChange={(e) => setYearOfStudy(e.target.value)}
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
              </select>
            </label>
          </div>

          <label className={styles.label}>
            Phone (optional)
            <input
              className={styles.input}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              placeholder="9876543210"
            />
          </label>

          <label className={styles.label}>
            Password (min 6 chars, letters + digits)
            <input
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Create password"
              required
            />
          </label>

          <label className={styles.label}>
            Confirm password
            <input
              className={styles.input}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              type="password"
              placeholder="Confirm password"
              required
            />
          </label>

          <button className={styles.primary} disabled={loading} type="submit">
            {loading ? 'Creating...' : 'Create account'}
          </button>

          <div className={styles.footer}>
            <span>
              Already have an account? <Link to="/login">Login</Link>
            </span>
          </div>
        </form>
      </div>
    </Layout>
  )
}

