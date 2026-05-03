import { useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import { Plus, Baby, HeartCrack } from 'lucide-react'

const EMPTY_BIRTH = { type:'birth', name:'', fatherName:'', motherName:'', dob:'', gender:'Male', kebele:'03' }
const EMPTY_DEATH = { type:'death', name:'', age:'', cause:'', dod:'', kebele:'03' }

export default function ClerkVitalEvents() {
  const { vitalEvents, addVitalEvent } = useData()
  const { user } = useAuth()
  const [modalOpen, setModalOpen] = useState(false)
  const [eventType, setEventType] = useState('birth')
  const [form, setForm] = useState(EMPTY_BIRTH)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const openModal = (type) => {
    setEventType(type)
    setForm(type === 'birth' ? EMPTY_BIRTH : EMPTY_DEATH)
    setModalOpen(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addVitalEvent({ ...form, recordedBy: user?.name })
    setModalOpen(false)
  }

  const columns = [
    { key:'type', label:'Event', render: v => <span className={v==='birth'?'badge-approved':'badge-rejected capitalize'}>{v}</span> },
    { key:'name', label:'Name' },
    { key:'kebele', label:'Kebele', render: v => `Kebele ${v}` },
    { key:'recordedAt', label:'Recorded On' },
    { key:'recordedBy', label:'Recorded By' },
  ]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white">Vital Events</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Record births and deaths in the kebele</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => openModal('birth')} className="btn-success flex items-center gap-2">
            <Baby size={15}/> Record Birth
          </button>
          <button onClick={() => openModal('death')} className="btn-danger flex items-center gap-2">
            <HeartCrack size={15}/> Record Death
          </button>
        </div>
      </div>

      <Table columns={columns} data={vitalEvents} searchKeys={['name','recordedBy']} />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={`Record ${eventType === 'birth' ? 'Birth' : 'Death'}`} size="md">
        <form onSubmit={handleSubmit} className="space-y-4">
          {eventType === 'birth' ? (
            <>
              <div><label className="label">Child's Full Name</label><input className="input-field" required value={form.name} onChange={set('name')} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Father's Name</label><input className="input-field" required value={form.fatherName} onChange={set('fatherName')} /></div>
                <div><label className="label">Mother's Name</label><input className="input-field" required value={form.motherName} onChange={set('motherName')} /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Date of Birth</label><input className="input-field" type="date" required value={form.dob} onChange={set('dob')} /></div>
                <div>
                  <label className="label">Gender</label>
                  <select className="input-field" value={form.gender} onChange={set('gender')}><option>Male</option><option>Female</option></select>
                </div>
              </div>
              <div><label className="label">Kebele</label><input className="input-field" value={form.kebele} onChange={set('kebele')} /></div>
            </>
          ) : (
            <>
              <div><label className="label">Deceased Full Name</label><input className="input-field" required value={form.name} onChange={set('name')} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Age</label><input className="input-field" type="number" required value={form.age} onChange={set('age')} /></div>
                <div><label className="label">Date of Death</label><input className="input-field" type="date" required value={form.dod} onChange={set('dod')} /></div>
              </div>
              <div><label className="label">Cause of Death</label><input className="input-field" value={form.cause} onChange={set('cause')} placeholder="e.g. Natural causes" /></div>
              <div><label className="label">Kebele</label><input className="input-field" value={form.kebele} onChange={set('kebele')} /></div>
            </>
          )}
          <div className="flex gap-3 pt-1">
            <button type="submit" className={eventType==='birth'?'btn-success flex-1':'btn-danger flex-1'}>Save Record</button>
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
