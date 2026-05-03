import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { usePermissions } from '../hooks/usePermissions'
import { PERMISSIONS } from '../data/permissions'
import {
  LayoutDashboard, Users, UserCircle, FileText, CheckCircle,
  UserPlus, FilePlus, Activity, X, Building2, ShieldCheck, Settings, Heart, Scissors
} from 'lucide-react'

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()
  const { hasPermission, hasRole } = usePermissions()

  const allMenuItems = [
    // Superadmin
    { to: '/superadmin',              label: 'Super Dashboard',       icon: ShieldCheck,     end: true,  show: hasRole('superadmin', false) },
    { to: '/superadmin/users',        label: 'All Users',             icon: Users,           show: hasRole('superadmin', false) },
    { to: '/superadmin/roles',        label: 'Roles & Permissions',   icon: Settings,        show: hasRole('superadmin', false) },

    // Admin
    { to: '/admin',                   label: 'Dashboard',             icon: LayoutDashboard, end: true,  show: hasRole('admin', false) },
    { to: '/admin/users',             label: 'Manage Users',          icon: Users,           show: hasRole('admin', false) && hasPermission(PERMISSIONS.MANAGE_USERS) },
    { to: '/admin/residents',         label: 'Manage Residents',      icon: UserCircle,      show: hasRole('admin', false) && hasPermission(PERMISSIONS.MANAGE_RESIDENTS) },
    { to: '/admin/requests',          label: 'Certificate Requests',  icon: FileText,        show: hasRole('admin', false) },
    { to: '/admin/approvals',         label: 'Approve / Reject',      icon: CheckCircle,     show: hasRole('admin', false) && hasPermission(PERMISSIONS.APPROVE_CERTIFICATES) },
    { to: '/admin/marriage-divorce',  label: 'Marriage & Divorce',    icon: Heart,           show: hasRole('admin', false) && (hasPermission(PERMISSIONS.APPROVE_MARRIAGE) || hasPermission(PERMISSIONS.APPROVE_DIVORCE)) },

    // Clerk
    { to: '/clerk',                   label: 'Dashboard',             icon: LayoutDashboard, end: true,  show: hasRole('clerk', false) },
    { to: '/clerk/register-resident', label: 'Register Resident',     icon: UserPlus,        show: hasRole('clerk', false) && hasPermission(PERMISSIONS.MANAGE_RESIDENTS) },
    { to: '/clerk/residents',         label: 'Manage Residents',      icon: UserCircle,      show: hasRole('clerk', false) && hasPermission(PERMISSIONS.MANAGE_RESIDENTS) },
    { to: '/clerk/requests',          label: 'Process Requests',      icon: FileText,        show: hasRole('clerk', false) },
    { to: '/clerk/vital-events',      label: 'Vital Events',          icon: Activity,        show: hasRole('clerk', false) && hasPermission(PERMISSIONS.RECORD_EVENTS) },
    { to: '/clerk/marriage-divorce',  label: 'Marriage & Divorce',    icon: Heart,           show: hasRole('clerk', false) && (hasPermission(PERMISSIONS.REGISTER_MARRIAGE) || hasPermission(PERMISSIONS.REGISTER_DIVORCE)) },

    // Resident
    { to: '/resident',                label: 'My Dashboard',          icon: LayoutDashboard, end: true,  show: hasRole('resident', false) },
    { to: '/resident/request',        label: 'Request Certificate',   icon: FilePlus,        show: hasRole('resident', false) && hasPermission(PERMISSIONS.REQUEST_CERTIFICATE) },
    { to: '/resident/civil-status',   label: 'Marriage & Divorce',    icon: Heart,           show: hasRole('resident', false) && hasPermission(PERMISSIONS.VIEW_OWN_DATA) },
    { to: '/resident/status',         label: 'My Certificates',       icon: CheckCircle,     show: hasRole('resident', false) && hasPermission(PERMISSIONS.VIEW_OWN_DATA) },
  ]

  const menu = allMenuItems.filter(m => m.show)

  const roleBadge = {
    superadmin: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
    admin:      'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
    clerk:      'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
    resident:   'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  }[user?.role] ?? ''

  const roleLabel = {
    superadmin: 'Super Admin',
    admin:      'Admin',
    clerk:      'Clerk',
    resident:   'Resident',
  }[user?.role] ?? user?.role

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={onClose} />}
      <aside className={`
        fixed top-0 left-0 h-full z-40 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700/60
        flex flex-col transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        <div className="flex items-center justify-between px-5 h-16 border-b border-gray-100 dark:border-gray-800 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary-800 dark:bg-primary-600 flex items-center justify-center">
              <Building2 size={16} className="text-white" />
            </div>
            <div>
              <p className="text-xs font-bold text-primary-800 dark:text-primary-400 font-display leading-none">IBKDMS</p>
              <p className="text-[10px] text-gray-400 leading-none mt-0.5">Ifa Bula Kebele</p>
            </div>
          </div>
          <button className="lg:hidden p-1 rounded text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="px-4 pt-4 pb-2">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${roleBadge}`}>
            {roleLabel} Panel
          </span>
        </div>

        <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
          {menu.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}>
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-4 py-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold text-sm">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{user?.name}</p>
              <p className="text-xs text-gray-400 truncate capitalize">{roleLabel}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
