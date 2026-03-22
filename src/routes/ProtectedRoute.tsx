import { Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/useAuthStore'
import type { ReactNode } from 'react'

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user, loading } = useAuthStore()

  if (loading) return <p>Loading...</p>

  if (!user) return <Navigate to="/login" />

  return children
}

export default ProtectedRoute