import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import { UserPlus, Trash2, ChevronUp, ChevronDown } from 'lucide-react'
import { ROLE_HIERARCHY, ROLE_LABELS } from '../../data/permissions'

const RB = { superadmin:'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300', admin:'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300', clerk:'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300', resident:'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300' }

export default function SuperAdminUsers() {
  const { userList, changeUserRole, toggleUserStatus, deleteUser, createStaffUser } = useAuth()
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [form, setForm] = useState({ name:'', username:'', email:'', phone:'', kebele:'03', role:'clerk', password:'' })
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const promote = u => { const i = ROLE_HIERARCHY.indexOf(u.role); if (i < ROLE_HIERARCHY.length-1) changeUserRole(u.id, ROLE_HIERARCHY[i+1]) }
  const demote  = u => { const i = ROLE_HIERARCHY.indexOf(u.role); if (i > 0) changeUserRole(u.id, ROLE_HIERARCHY[i-1]) }

  const handleCreate = (e) => {
    e.preventDefault()
    createStaffUser(form)
    setModalOpen(false)
    setForm({ name:'', username:'', email:'', phone:'', kebele:'03', role:'clerk', password:'' })
  }

  const columns = [
    { key:'name', label:'Name' },
    { key:'email', label:'Email', render:(v,row) => <span className="text-xs font-mono">{v||row.username}</span> },
    { key:'role', label:'Role', render: v => <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${RB[v]}`}>{ROLE_LABELS[v]}</span> },
    { key:'kebele', label:'Kebele', render: v => `Kebele ${v}` },
    { key:'status', label:'Status', render: v => <span className={v==='active'?'badge-approved':'badge-rejected'}>{v}</span> },
    { key:'createdAt', label:'Created' },
  ]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white">All System Users</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{userList.length} users · Promote / demote with arrows</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2"><UserPlus size={15}/> Create User</button>
      </div>

      <Table columns={columns} data={userList} searchKeys={['name','email','username','role']}
        actions={row => (
          <div className="flex items-center gap-1 justify-end">
            <button onClick={() => promote(row)} disabled={row.role==='superadmin'} title="Promote"
              className="p-1.5 rounded text-gray-400 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 disabled:opacity-30 transition-colors"><ChevronUp size={15}/></button>
            <button onClick={() => demote(row)} disabled={row.role==='resident'} title="Demote"
              className="p-1.5 rounded text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/20 disabled:opacity-30 transition-colors"><ChevronDown size={15}/></button>
            <button onClick={() => toggleUserStatus(row.id)}
              className="px-2 py-1 rounded text-xs text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transition-colors">
              {row.status==='active'?'Deactivate':'Activate'}
            </button>
            <button onClick={() => setConfirmDelete(row)}
              className="p-1.5 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={14}/></button>
          </div>
        )}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create User Account">
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Full Name</label><input className="input-field" required value={form.name} onChange={set('name')} /></div>
            <div><label className="label">Username</label><input className="input-field" required value={form.username} onChange={set('username')} /></div>
          </div>
          <div><label className="label">Email</label><input className="input-field" type="email" required value={form.email} onChange={set('email')} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Role</label>
              <select className="input-field" value={form.role} onChange={set('role')}>
                {ROLE_HIERARCHY.map(r => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}
              </select>
            </div>
            <div><label className="label">Kebele</label><input className="input-field" value={form.kebele} onChange={set('kebele')} /></div>
          </div>
          <div><label className="label">Phone</label><input className="input-field" value={form.phone} onChange={set('phone')} /></div>
          <div><label className="label">Password</label><input className="input-field" type="password" required minLength={6} value={form.password} onChange={set('password')} /></div>
          <div className="flex gap-3 pt-1">
            <button type="submit" className="btn-primary flex-1">Create</button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Confirm Delete" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Delete <strong>{confirmDelete?.name}</strong>?</p>
        <div className="flex gap-3">
          <button className="btn-danger flex-1" onClick={() => { deleteUser(confirmDelete.id); setConfirmDelete(null) }}>Delete</button>
          <button className="btn-secondary flex-1" onClick={() => setConfirmDelete(null)}>Cancel</button>
        </div>
      </Modal>
    </div>
  )
}
