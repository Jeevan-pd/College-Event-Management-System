import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, role }) {
  const { isAuthed, role: currentRole } = useAuth()

  if (!isAuthed) return <Navigate to="/login" replace />
  if (role && currentRole !== role) return <Navigate to="/" replace />
  return children
}

