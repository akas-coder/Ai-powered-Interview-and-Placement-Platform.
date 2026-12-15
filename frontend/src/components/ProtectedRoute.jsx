import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * ProtectedRoute component.
 * Wraps any route that requires the user to be logged in.
 *
 * HOW IT WORKS:
 * - If still loading (checking localStorage): show spinner
 * - If user is logged in: render the protected page
 * - If user is NOT logged in: redirect to /login
 *
 * Usage in App.jsx:
 * <ProtectedRoute><Dashboard /></ProtectedRoute>
 */
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <p>Loading...</p>
      </div>
    )
  }

  // Not logged in? Redirect to login page
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Logged in? Render the protected content
  return children
}

export default ProtectedRoute
