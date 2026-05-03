import { useData } from '../../context/DataContext'
import StatCard from '../../components/StatCard'
import { Users, UserCircle, FileText, CheckCircle, Clock, Heart, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  const { residents, requests, users, marriages, divorces } = useData()

  const pending  = requests.filter(r => r.status === 'pending').length
  const approved = requests.filter(r => r.status === 'approved').length
  const rejected = requests.filter(r => r.status === 'rejected').length
  const pendingMarriages = marriages.filter(m => m.status === 'pending').length
  const pendingDivorces  = divorces.filter(d => d.status === 'pending').length

  const recent = [...requests].sort((a,b) => b.id - a.id).slice(0,5)

  return (
    <div className="space-y-6">
      {/* Main stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Residents"  value={residents.length} icon={UserCircle}  color="blue"   sub="Registered in kebele" />
        <StatCard title="Staff Users"      value={users.length}     icon={Users}       color="purple" sub="Admin & clerks" />
        <StatCard title="Pending Requests" value={pending}          icon={Clock}       color="amber"  sub="Awaiting review" />
        <StatCard title="Approved Certs"   value={approved}         icon={CheckCircle} color="green"  sub="All time" />
      </div>

      {/* Civil status summary */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400">
            <Heart size={22} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Marriages</p>
            <p className="text-2xl font-bold font-display text-gray-900 dark:text-white">{marriages.length}</p>
            {pendingMarriages > 0 && (
              <Link to="/admin/marriage-divorce" className="text-xs text-amber-500 hover:underline">{pendingMarriages} pending approval →</Link>
            )}
          </div>
        </div>
        <div className="card p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400">
            <Scissors size={22} />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Divorces</p>
            <p className="text-2xl font-bold font-display text-gray-900 dark:text-white">{divorces.length}</p>
            {pendingDivorces > 0 && (
              <Link to="/admin/marriage-divorce" className="text-xs text-amber-500 hover:underline">{pendingDivorces} pending approval →</Link>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Recent certificate requests */}
        <div className="lg:col-span-2 card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900 dark:text-white text-sm">Recent Certificate Requests</h3>
            <Link to="/admin/requests" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">View all</Link>
          </div>
          <div className="space-y-2">
            {recent.map(r => (
              <div key={r.id} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{r.residentName}</p>
                  <p className="text-xs text-gray-400 capitalize">{r.type} certificate · {r.submittedAt}</p>
                </div>
                <span className={`badge-${r.status}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="card p-5">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">Request Summary</h3>
          <div className="space-y-3">
            {[
              { label: 'Pending',  count: pending,  color: 'bg-amber-400', pct: Math.round(pending  / (requests.length || 1) * 100) },
              { label: 'Approved', count: approved, color: 'bg-green-500', pct: Math.round(approved / (requests.length || 1) * 100) },
              { label: 'Rejected', count: rejected, color: 'bg-red-500',   pct: Math.round(rejected / (requests.length || 1) * 100) },
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 dark:text-gray-400">{item.label}</span>
                  <span className="font-medium text-gray-900 dark:text-white">{item.count}</span>
                </div>
                <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full transition-all duration-500`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700">
            <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3">Resident Activity</h4>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Active</span>
              <span className="font-medium">{residents.filter(r => r.status === 'active').length}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-600 dark:text-gray-400">Inactive</span>
              <span className="font-medium">{residents.filter(r => r.status === 'inactive').length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
