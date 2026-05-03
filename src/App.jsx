import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { DataProvider } from './context/DataContext'
import ProtectedRoute from './components/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'
import { PERMISSIONS } from './data/permissions'

// Public
import HomePage          from './pages/public/HomePage'
import LoginPage         from './pages/public/LoginPage'
import RegisterPage      from './pages/public/RegisterPage'
import UnauthorizedPage  from './pages/public/UnauthorizedPage'

// Super Admin
import SuperAdminDashboard from './pages/superadmin/SuperAdminDashboard'
import SuperAdminUsers     from './pages/superadmin/SuperAdminUsers'
import SuperAdminRoles     from './pages/superadmin/SuperAdminRoles'
import SuperAdminSystem    from './pages/superadmin/SuperAdminSystem'

// Admin
import AdminDashboard        from './pages/admin/AdminDashboard'
import AdminUsers            from './pages/admin/AdminUsers'
import AdminRequests         from './pages/admin/AdminRequests'
import AdminApprovals        from './pages/admin/AdminApprovals'
import AdminMarriageDivorce  from './pages/admin/AdminMarriageDivorce'

// Clerk
import ClerkDashboard           from './pages/clerk/ClerkDashboard'
import ClerkRegisterResident    from './pages/clerk/ClerkRegisterResident'
import ClerkRequests            from './pages/clerk/ClerkRequests'
import ClerkVitalEvents         from './pages/clerk/ClerkVitalEvents'
import ClerkMarriageDivorce     from './pages/clerk/ClerkMarriageDivorce'

// Resident
import ResidentDashboard    from './pages/resident/ResidentDashboard'
import ResidentRequest      from './pages/resident/ResidentRequest'
import ResidentStatus       from './pages/resident/ResidentStatus'
import ResidentCivilStatus  from './pages/resident/ResidentCivilStatus'

// Shared
import ResidentsPage from './pages/shared/ResidentsPage'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>
              {/* ── Public ── */}
              <Route path="/"             element={<HomePage />} />
              <Route path="/login"        element={<LoginPage />} />
              <Route path="/register"     element={<RegisterPage />} />
              <Route path="/unauthorized" element={<UnauthorizedPage />} />

              {/* ── Super Admin ── */}
              <Route path="/superadmin" element={
                <ProtectedRoute role="superadmin"><DashboardLayout /></ProtectedRoute>
              }>
                <Route index           element={<SuperAdminDashboard />} />
                <Route path="users"    element={<SuperAdminUsers />} />
                <Route path="roles"    element={<SuperAdminRoles />} />
                <Route path="residents"element={<ResidentsPage />} />
                <Route path="system"   element={<SuperAdminSystem />} />
              </Route>

              {/* ── Admin ── */}
              <Route path="/admin" element={
                <ProtectedRoute roles={['admin','superadmin']}><DashboardLayout /></ProtectedRoute>
              }>
                <Route index             element={<AdminDashboard />} />
                <Route path="users"      element={
                  <ProtectedRoute permission={PERMISSIONS.MANAGE_USERS}><AdminUsers /></ProtectedRoute>
                } />
                <Route path="residents"  element={
                  <ProtectedRoute permission={PERMISSIONS.MANAGE_RESIDENTS}><ResidentsPage /></ProtectedRoute>
                } />
                <Route path="requests"   element={<AdminRequests />} />
                <Route path="approvals"  element={
                  <ProtectedRoute permission={PERMISSIONS.APPROVE_CERTIFICATES}><AdminApprovals /></ProtectedRoute>
                } />
                <Route path="marriage-divorce" element={
                  <ProtectedRoute permissions={[PERMISSIONS.APPROVE_MARRIAGE, PERMISSIONS.APPROVE_DIVORCE]}><AdminMarriageDivorce /></ProtectedRoute>
                } />
              </Route>

              {/* ── Clerk ── */}
              <Route path="/clerk" element={
                <ProtectedRoute role="clerk"><DashboardLayout /></ProtectedRoute>
              }>
                <Route index                   element={<ClerkDashboard />} />
                <Route path="register-resident" element={
                  <ProtectedRoute permission={PERMISSIONS.MANAGE_RESIDENTS}><ClerkRegisterResident /></ProtectedRoute>
                } />
                <Route path="residents"         element={
                  <ProtectedRoute permission={PERMISSIONS.MANAGE_RESIDENTS}><ResidentsPage /></ProtectedRoute>
                } />
                <Route path="requests"          element={<ClerkRequests />} />
                <Route path="vital-events"      element={
                  <ProtectedRoute permission={PERMISSIONS.RECORD_EVENTS}><ClerkVitalEvents /></ProtectedRoute>
                } />
                <Route path="marriage-divorce"  element={
                  <ProtectedRoute permissions={[PERMISSIONS.REGISTER_MARRIAGE, PERMISSIONS.REGISTER_DIVORCE]}><ClerkMarriageDivorce /></ProtectedRoute>
                } />
              </Route>

              {/* ── Resident ── */}
              <Route path="/resident" element={
                <ProtectedRoute role="resident"><DashboardLayout /></ProtectedRoute>
              }>
                <Route index          element={<ResidentDashboard />} />
                <Route path="request" element={
                  <ProtectedRoute permission={PERMISSIONS.REQUEST_CERTIFICATE}><ResidentRequest /></ProtectedRoute>
                } />
                <Route path="civil-status" element={
                  <ProtectedRoute permission={PERMISSIONS.VIEW_OWN_DATA}><ResidentCivilStatus /></ProtectedRoute>
                } />
                <Route path="status"  element={
                  <ProtectedRoute permission={PERMISSIONS.VIEW_OWN_DATA}><ResidentStatus /></ProtectedRoute>
                } />
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}
