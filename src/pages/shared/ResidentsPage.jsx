import { useState } from 'react'
import { useData } from '../../context/DataContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import { UserPlus, Edit2, Trash2 } from 'lucide-react'

const EMPTY = { fullName:'', fatherName:'', motherName:'', gender:'Male', dob:'', kebele:'03', houseNo:'', phone:'', idNo:'' }

export default function ResidentsPage() {
  const { residents, addResident, updateResident, deleteResident } = useData()
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [confirmDelete, setConfirmDelete] = useState(null)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModalOpen(true) }
  const openEdit = (r) => { setEditing(r); setForm({ ...r }); setModalOpen(true) }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editing) updateResident(editing.id, form)
    else addResident(form)
    setModalOpen(false)
  }

  const columns = [
    { key:'idNo', label:'ID No.' },
    { key:'fullName', label:'Full Name' },
    { key:'fatherName', label:"Father's Name" },
    { key:'gender', label:'Gender' },
    { key:'dob', label:'Date of Birth' },
    { key:'houseNo', label:'House No.' },
    { key:'phone', label:'Phone' },
    { key:'status', label:'Status', render: v => <span className={v==='active'?'badge-approved':'badge-rejected'}>{v}</span> },
  ]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white">Residents</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">{residents.length} registered residents in Kebele 03</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <UserPlus size={15}/> Add Resident
        </button>
      </div>

      <Table
        columns={columns}
        data={residents}
        searchKeys={['fullName','fatherName','idNo','phone','houseNo']}
        actions={row => (
          <div className="flex items-center gap-2 justify-end">
            <button onClick={() => openEdit(row)} className="p-1.5 rounded text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"><Edit2 size={14}/></button>
            <button onClick={() => setConfirmDelete(row)} className="p-1.5 rounded text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"><Trash2 size={14}/></button>
          </div>
        )}
      />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Resident' : 'Add Resident'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">Full Name</label><input className="input-field" required value={form.fullName} onChange={set('fullName')} /></div>
            <div><label className="label">Father's Name</label><input className="input-field" required value={form.fatherName} onChange={set('fatherName')} /></div>
            <div><label className="label">Mother's Name</label><input className="input-field" value={form.motherName} onChange={set('motherName')} /></div>
            <div>
              <label className="label">Gender</label>
              <select className="input-field" value={form.gender} onChange={set('gender')}>
                <option>Male</option><option>Female</option>
              </select>
            </div>
            <div><label className="label">Date of Birth</label><input className="input-field" type="date" required value={form.dob} onChange={set('dob')} /></div>
            <div><label className="label">Kebele No.</label><input className="input-field" value={form.kebele} onChange={set('kebele')} /></div>
            <div><label className="label">House No.</label><input className="input-field" required value={form.houseNo} onChange={set('houseNo')} placeholder="e.g. B-142" /></div>
            <div><label className="label">Phone</label><input className="input-field" value={form.phone} onChange={set('phone')} placeholder="09XXXXXXXX" /></div>
            <div><label className="label">ID / File No.</label><input className="input-field" value={form.idNo} onChange={set('idNo')} placeholder="ET-03-XXXX" /></div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1">{editing ? 'Save Changes' : 'Add Resident'}</button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      <Modal open={!!confirmDelete} onClose={() => setConfirmDelete(null)} title="Confirm Delete" size="sm">
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Delete resident record for <strong>{confirmDelete?.fullName}</strong>?</p>
        <div className="flex gap-3">
          <button className="btn-danger flex-1" onClick={() => { deleteResident(confirmDelete.id); setConfirmDelete(null) }}>Delete</button>
          <button className="btn-secondary flex-1" onClick={() => setConfirmDelete(null)}>Cancel</button>
        </div>
      </Modal>
    </div>
  )
}
