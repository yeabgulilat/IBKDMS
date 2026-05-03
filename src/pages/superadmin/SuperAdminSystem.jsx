import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { ShieldCheck, Database, Users, FileText, Activity } from 'lucide-react'

export default function SuperAdminSystem() {
  const { userStore } = useAuth()
  const { residents, requests, vitalEvents } = useData()

  const stats = [
    { label: 'Total system users',       value: userStore.length,                            icon: Users },
    { label: 'Registered residents',     value: residents.length,                            icon: ShieldCheck },
    { label: 'Certificate requests',     value: requests.length,                             icon: FileText },
    { label: 'Pending requests',         value: requests.filter(r=>r.status==='pending').length, icon: Database },
    { label: 'Vital events recorded',    value: vitalEvents.length,                          icon: Activity },
    { label: 'Approved certificates',    value: requests.filter(r=>r.status==='approved').length, icon: FileText },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-gray-900 dark:text-white">System Control</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Full system health and data overview</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card p-5 flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400">
              <Icon size={20}/>
            </div>
            <div>
              <p className="text-2xl font-bold font-display text-gray-900 dark:text-white">{value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-5">
        <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">User Accounts Summary</h3>
        <div className="space-y-2">
          {userStore.map(u => (
            <div key={u.id} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700/50 last:border-0 text-sm">
              <div>
                <span className="font-medium text-gray-900 dark:text-white">{u.name}</span>
                <span className="text-gray-400 font-mono text-xs ml-2">@{u.username}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-400">{u.permissions?.length ?? 0} perms</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full font-medium
                  ${u.role==='superadmin'?'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300':
                    u.role==='admin'?'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300':
                    u.role==='clerk'?'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300':
                    'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'}`}>
                  {u.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
