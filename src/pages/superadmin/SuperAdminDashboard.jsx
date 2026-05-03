import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import StatCard from '../../components/StatCard'
import { Users, UserCircle, FileText, ShieldCheck, Activity } from 'lucide-react'
import { ROLE_HIERARCHY, ROLE_LABELS } from '../../data/permissions'

export default function SuperAdminDashboard() {
  const { userList } = useAuth()
  const { residents, requests, vitalEvents } = useData()
  const roleCount = ROLE_HIERARCHY.reduce((acc, r) => { acc[r] = userList.filter(u => u.role === r).length; return acc }, {})

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-900/30">
          <ShieldCheck size={20} className="text-purple-700 dark:text-purple-400" />
        </div>
        <div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white">Super Admin Control Panel</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Full system visibility and control</p>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={userList.length} icon={Users} color="purple" />
        <StatCard title="Residents" value={residents.length} icon={UserCircle} color="blue" />
        <StatCard title="Cert. Requests" value={requests.length} icon={FileText} color="amber" />
        <StatCard title="Vital Events" value={vitalEvents.length} icon={Activity} color="green" />
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">Users by Role</h3>
          <div className="space-y-3">
            {[...ROLE_HIERARCHY].reverse().map(role => {
              const count = roleCount[role] || 0
              const pct = Math.round((count / (userList.length || 1)) * 100)
              const colors = { superadmin:'bg-purple-500', admin:'bg-blue-500', clerk:'bg-green-500', resident:'bg-gray-400' }
              return (
                <div key={role}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600 dark:text-gray-400">{ROLE_LABELS[role]}</span>
                    <span className="font-medium text-gray-900 dark:text-white">{count}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div className={`h-full ${colors[role]} rounded-full`} style={{ width:`${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">Recent Users</h3>
          <div className="space-y-2">
            {[...userList].sort((a,b) => b.id - a.id).slice(0,6).map(u => (
              <div key={u.id} className="flex items-center justify-between py-1.5 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold text-xs">{u.name?.charAt(0)}</div>
                  <div><p className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</p><p className="text-xs text-gray-400">{u.email}</p></div>
                </div>
                <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                  u.role==='superadmin'?'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300':
                  u.role==='admin'?'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300':
                  u.role==='clerk'?'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300':
                  'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>{ROLE_LABELS[u.role]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
