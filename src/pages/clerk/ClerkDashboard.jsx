import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatCard from '../../components/StatCard'
import { UserCircle, Clock, Heart, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ClerkDashboard() {
  const { residents, requests, vitalEvents, marriages, divorces } = useData()
  const { user } = useAuth()

  const pending = requests.filter(r => r.status === 'pending')
  const recentEvents = [...vitalEvents].sort((a,b) => b.id - a.id).slice(0,4)
  const recentMarriages = [...marriages].sort((a,b) => b.id - a.id).slice(0,3)
  const recentDivorces  = [...divorces].sort((a,b) => b.id - a.id).slice(0,3)
  const pendingMarriages = marriages.filter(m => m.status === 'pending').length
  const pendingDivorces  = divorces.filter(d => d.status === 'pending').length

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-gray-900 dark:text-white">Good day, {user?.name?.split(' ')[0]}!</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Kebele {user?.kebele} — Clerk Dashboard</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Residents"        value={residents.length}  icon={UserCircle} color="blue" />
        <StatCard title="Pending Requests" value={pending.length}    icon={Clock}      color="amber" />
        <StatCard title="Marriages"        value={marriages.length}  icon={Heart}      color="pink"  sub={pendingMarriages > 0 ? `${pendingMarriages} pending` : null} />
        <StatCard title="Divorces"         value={divorces.length}   icon={Scissors}   color="amber" sub={pendingDivorces > 0 ? `${pendingDivorces} pending` : null} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Pending certificate requests */}
        <div className="card p-5">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">Pending Requests</h3>
          {pending.length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">No pending requests</p>
          ) : (
            <div className="space-y-2">
              {pending.slice(0,5).map(r => (
                <div key={r.id} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{r.residentName}</p>
                    <p className="text-xs text-gray-400 capitalize">{r.type} · {r.submittedAt}</p>
                  </div>
                  <span className="badge-pending">Pending</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Vital Events */}
        <div className="card p-5">
          <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">Recent Vital Events</h3>
          {recentEvents.length === 0 ? (
            <p className="text-sm text-gray-400 py-4 text-center">No events recorded</p>
          ) : (
            <div className="space-y-2">
              {recentEvents.map(e => (
                <div key={e.id} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{e.name}</p>
                    <p className="text-xs text-gray-400">{e.recordedAt} · by {e.recordedBy}</p>
                  </div>
                  <span className={e.type === 'birth' ? 'badge-approved' : 'badge-rejected'}>{e.type}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Civil Status summary */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-2">
              <Heart size={15} className="text-pink-500" /> Recent Marriages
            </h3>
            <Link to="/clerk/marriage-divorce" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">View all</Link>
          </div>
          {recentMarriages.length === 0 ? (
            <p className="text-sm text-gray-400 py-3 text-center">No marriages recorded</p>
          ) : (
            <div className="space-y-2">
              {recentMarriages.map(m => (
                <div key={m.id} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{m.husbandName} & {m.wifeName}</p>
                    <p className="text-xs text-gray-400">{m.date} · by {m.registeredBy}</p>
                  </div>
                  <span className={`badge-${m.status === 'approved' ? 'approved' : m.status === 'rejected' ? 'rejected' : 'pending'}`}>{m.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-2">
              <Scissors size={15} className="text-amber-500" /> Recent Divorces
            </h3>
            <Link to="/clerk/marriage-divorce" className="text-xs text-primary-600 dark:text-primary-400 hover:underline">View all</Link>
          </div>
          {recentDivorces.length === 0 ? (
            <p className="text-sm text-gray-400 py-3 text-center">No divorces recorded</p>
          ) : (
            <div className="space-y-2">
              {recentDivorces.map(d => (
                <div key={d.id} className="flex items-center justify-between py-2 border-b border-gray-50 dark:border-gray-700/50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{d.partner1} & {d.partner2}</p>
                    <p className="text-xs text-gray-400">{d.date} · by {d.registeredBy}</p>
                  </div>
                  <span className={`badge-${d.status === 'approved' ? 'approved' : d.status === 'rejected' ? 'rejected' : 'pending'}`}>{d.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
