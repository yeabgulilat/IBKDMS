import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import { ROLE_HIERARCHY, canPromoteTo, PERMISSIONS } from '../../data/permissions'
import { UserPlus, Trash2, Edit2 } from 'lucide-react'

export default function AdminUsers() {
  const { user, userStore, addStaffUser, deleteUser, changeUserRole } = useAuth()
  const [addModal, setAddModal] = useState(false)
  const [confirmDel, setConfirmDel] = useState(null)
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'clerk', kebele:'03', phone:'' })
  const [addError, setAddError] = useState('')
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  // Admin can see all non-superadmin users
  const visible = userStore.filter(u => u.role !== 'superadmin')

  const handleAdd = (e) => {
    e.preventDefault()
    if (form.role === 'superadmin') { setAddError('Admins cannot create superadmin accounts.'); return }
    const res = addStaffUser({ ...form, username: form.email.split('@')[0] })
    if (!res.success) { setAddError(res.message); return }
    setAddModal(false)
    setForm({ name:'', email:'', password:'', role:'clerk', kebele:'03', phone:'' })
    setAddError('')
  }

  const ROLE_BADGE = {
    admin:    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
    clerk:    'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
    resident: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
  }

  const columns = [
    { key:'name',     label:'Name' },
    { key:'username', label:'Username', render: v => <span className="font-mono text-xs">{v}</span> },
    { key:'email',    label:'Email' },
    { key:'role',     label:'Role', render: v => (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${ROLE_BADGE[v] ?? ''}`}>{v}</span>
    )},
    { key:'phone',    label:'Phone' },
  ]

  // Assignable roles for admin (all except superadmin)
  const assignableRoles = ROLE_HIERARCHY.filter(r => r !== 'superadmin')

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white">Manage Users</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Assign roles and manage staff accounts</p>
        </div>
        <button onClick={() => setAddModal(true)} className="btn-primary flex items-center gap-2">
          <UserPlus size={15}/> Add User
        </button>
      </div>

      <Table
        columns={columns}
        data={visible}
        searchKeys={['name','email','username','role']}
        actions={row => row.id === user.id ? null : (
          <div className="flex items-center gap-1.5 justify-end">
            {/* Quick role change */}
            <select
              value={row.role}
              onChange={e => changeUserRole(row.id, e.target.value)}
              className="text-xs border border-gray-200 dark:border-gray-600 rounded-lg px-2 py-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 focus:outline-none"
              onClick={e => e.stopPropagation()}>
              {assignableRoles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
            <button onClick={() => setConfirmDel(row)}
              className="p-1.5 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
              <Trash2 size={14}/>
            </button>
          </div>
        )}
      />

      <Modal open={addModal} onClose={() => { setAddModal(false); setAddError('') }} title="Add User">
        <form onSubmit={handleAdd} className="space-y-4">
          {addError && <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm px-3 py-2 rounded-lg">{addError}</div>}
          <div><label className="label">Full Name</label><input className="input-field" required value={form.name} onChange={set('name')} /></div>
          <div><label className="label">Email</label><input className="input-field" type="email" required value={form.email} onChange={set('email')} /></div>
          <div><label className="label">Password</label><input className="input-field" type="password" minLength={6} required value={form.password} onChange={set('password')} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Role</label>
              <select className="input-field" value={form.role} onChange={set('role')}>
                {assignableRoles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div><label className="label">Kebele</label><input className="input-field" value={form.kebele} onChange={set('kebele')} /></div>
          </div>
          <div><label className="label">Phone</label><input className="input-field" value={form.phone} onChange={set('phone')} /></div>
          <div className="flex gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1">Create</button>
            <button type="button" onClick={() => setAddModal(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!confirmDel} onClose={() => setConfirmDel(null)} title="Delete User" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Delete <strong>{confirmDel?.name}</strong>?</p>
        <div className="flex gap-3">
          <button className="btn-danger flex-1" onClick={() => { deleteUser(confirmDel.id); setConfirmDel(null) }}>Delete</button>
          <button className="btn-secondary flex-1" onClick={() => setConfirmDel(null)}>Cancel</button>
        </div>
      </Modal>
    </div>
  )
}
