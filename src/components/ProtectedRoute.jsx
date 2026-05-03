import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ROLE_HOME = {
  resident:   '/resident',
  clerk:      '/clerk',
  admin:      '/admin',
  superadmin: '/superadmin',
}

/**
 * Usage:
 *   <ProtectedRoute role="admin">            — requires exact role
 *   <ProtectedRoute permission="manage_users"> — requires permission
 *   <ProtectedRoute roles={["admin","superadmin"]}> — any of these roles
 */
export default function ProtectedRoute({ children, role, roles, permission, permissions }) {
  const { user, hasRole, hasPermission } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  // Role check
  if (role && !hasRole(role)) {
    return <Navigate to={ROLE_HOME[user.role] ?? '/login'} replace />
  }
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={ROLE_HOME[user.role] ?? '/login'} replace />
  }

  // Permission check
  if (permission && !hasPermission(permission)) {
    return <Navigate to="/unauthorized" replace />
  }
  if (permissions && !permissions.some(p => hasPermission(p))) {
    return <Navigate to="/unauthorized" replace />
  }

  return children
}
