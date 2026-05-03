import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { PERMISSIONS, ROLE_PERMISSIONS, ROLE_HIERARCHY } from '../../data/permissions'
import { Save, RotateCcw } from 'lucide-react'

const ALL_PERMS = Object.values(PERMISSIONS)

const PERM_LABELS = {
  [PERMISSIONS.VIEW_DASHBOARD]:       'View Dashboard',
  [PERMISSIONS.MANAGE_USERS]:         'Manage Users',
  [PERMISSIONS.ASSIGN_ROLES]:         'Assign Roles',
  [PERMISSIONS.MANAGE_RESIDENTS]:     'Manage Residents',
  [PERMISSIONS.RECORD_EVENTS]:        'Record Vital Events',
  [PERMISSIONS.APPROVE_CERTIFICATES]: 'Approve Certificates',
  [PERMISSIONS.REQUEST_CERTIFICATE]:  'Request Certificate',
  [PERMISSIONS.VIEW_OWN_DATA]:        'View Own Data',
}

export default function SuperAdminRoles() {
  const { userStore, setUserPermissions } = useAuth()

  // Group users by role for per-user permission editing
  const [selectedRole, setSelectedRole] = useState('admin')
  const [saving, setSaving] = useState(null)
  const [saved, setSaved] = useState(null)

  // Local editable permission state per user (keyed by userId)
  const [edits, setEdits] = useState({})

  const usersOfRole = userStore.filter(u => u.role === selectedRole)

  const getPerms = (userId) => {
    if (edits[userId]) return edits[userId]
    const u = userStore.find(u => u.id === userId)
    return u?.permissions ?? []
  }

  const togglePerm = (userId, perm) => {
    const current = getPerms(userId)
    const updated = current.includes(perm)
      ? current.filter(p => p !== perm)
      : [...current, perm]
    setEdits(e => ({ ...e, [userId]: updated }))
  }

  const handleSave = async (userId) => {
    setSaving(userId)
    await new Promise(r => setTimeout(r, 300))
    setUserPermissions(userId, getPerms(userId))
    setSaving(null)
    setSaved(userId)
    setTimeout(() => setSaved(null), 2000)
  }

  const handleReset = (userId) => {
    setEdits(e => { const n = { ...e }; delete n[userId]; return n })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display font-bold text-gray-900 dark:text-white">Roles & Permissions</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">View default permissions per role and fine-tune individual users</p>
      </div>

      {/* Default role permissions reference */}
      <div className="card p-5">
        <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">Default Role Permissions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <th className="text-left py-2 px-3 text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wide">Permission</th>
                {ROLE_HIERARCHY.slice().reverse().map(r => (
                  <th key={r} className="py-2 px-3 text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wide capitalize text-center">{r}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
              {ALL_PERMS.map(perm => (
                <tr key={perm} className="hover:bg-gray-50/60 dark:hover:bg-gray-700/20">
                  <td className="py-2 px-3 text-gray-700 dark:text-gray-300 font-medium">{PERM_LABELS[perm]}</td>
                  {ROLE_HIERARCHY.slice().reverse().map(r => (
                    <td key={r} className="py-2 px-3 text-center">
                      {ROLE_PERMISSIONS[r].includes(perm)
                        ? <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
                        : <span className="text-gray-300 dark:text-gray-600">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Per-user permission editor */}
      <div className="card p-5">
        <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 text-sm">Fine-tune User Permissions</h3>

        {/* Role tabs */}
        <div className="flex gap-2 flex-wrap mb-5">
          {ROLE_HIERARCHY.slice().reverse().map(r => (
            <button key={r} onClick={() => setSelectedRole(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors border ${
                selectedRole === r
                  ? 'bg-primary-800 dark:bg-primary-600 text-white border-primary-800'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}>{r} ({userStore.filter(u => u.role === r).length})</button>
          ))}
        </div>

        {usersOfRole.length === 0 ? (
          <p className="text-sm text-gray-400 py-4 text-center">No users with this role.</p>
        ) : (
          <div className="space-y-4">
            {usersOfRole.map(u => {
              const perms = getPerms(u.id)
              const isDirty = !!edits[u.id]
              return (
                <div key={u.id} className="border border-gray-100 dark:border-gray-700 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center text-primary-700 dark:text-primary-300 font-bold text-xs">
                        {u.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{u.name}</p>
                        <p className="text-xs text-gray-400 font-mono">{u.username}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {isDirty && (
                        <button onClick={() => handleReset(u.id)}
                          className="p-1.5 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" title="Reset">
                          <RotateCcw size={14}/>
                        </button>
                      )}
                      <button onClick={() => handleSave(u.id)} disabled={saving === u.id}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                          saved === u.id
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 hover:bg-primary-100 dark:hover:bg-primary-900/40'
                        }`}>
                        <Save size={11}/>
                        {saved === u.id ? 'Saved!' : saving === u.id ? 'Saving…' : 'Save'}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {ALL_PERMS.map(perm => (
                      <label key={perm} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" checked={perms.includes(perm)}
                          onChange={() => togglePerm(u.id, perm)}
                          className="w-3.5 h-3.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
                        <span className="text-xs text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                          {PERM_LABELS[perm]}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
