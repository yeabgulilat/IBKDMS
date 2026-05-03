import { useState } from 'react'
import { useData } from '../../context/DataContext'
import { CheckCircle } from 'lucide-react'

const EMPTY = { fullName:'', fatherName:'', motherName:'', gender:'Male', dob:'', kebele:'03', houseNo:'', phone:'', idNo:'', status:'active' }

export default function ClerkRegisterResident() {
  const { addResident } = useData()
  const [form, setForm] = useState(EMPTY)
  const [done, setDone] = useState(null)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const newR = addResident(form)
    setDone(newR)
  }

  if (done) return (
    <div className="max-w-md mx-auto mt-8">
      <div className="card p-8 text-center">
        <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="text-green-600 dark:text-green-400" size={28}/>
        </div>
        <h2 className="font-display font-bold text-gray-900 dark:text-white mb-1">Resident Registered</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1"><strong>{done.fullName}</strong> has been added to the system.</p>
        <p className="text-xs text-gray-400 mb-6">Kebele {done.kebele} · House No. {done.houseNo}</p>
        <div className="flex gap-3">
          <button onClick={() => { setForm(EMPTY); setDone(null) }} className="btn-primary flex-1">Add Another</button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-2xl">
      <div className="mb-5">
        <h2 className="font-display font-bold text-gray-900 dark:text-white">Register New Resident</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Enter the resident's details below.</p>
      </div>

      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">Full Name *</label><input className="input-field" required value={form.fullName} onChange={set('fullName')} /></div>
            <div><label className="label">Father's Name *</label><input className="input-field" required value={form.fatherName} onChange={set('fatherName')} /></div>
            <div><label className="label">Mother's Name</label><input className="input-field" value={form.motherName} onChange={set('motherName')} /></div>
            <div>
              <label className="label">Gender *</label>
              <select className="input-field" value={form.gender} onChange={set('gender')}>
                <option>Male</option><option>Female</option>
              </select>
            </div>
            <div><label className="label">Date of Birth *</label><input className="input-field" type="date" required value={form.dob} onChange={set('dob')} /></div>
            <div><label className="label">Phone Number</label><input className="input-field" value={form.phone} onChange={set('phone')} placeholder="09XXXXXXXX" /></div>
            <div><label className="label">Kebele No. *</label><input className="input-field" required value={form.kebele} onChange={set('kebele')} /></div>
            <div><label className="label">House No. *</label><input className="input-field" required value={form.houseNo} onChange={set('houseNo')} placeholder="e.g. B-142" /></div>
            <div><label className="label">National ID / File No.</label><input className="input-field" value={form.idNo} onChange={set('idNo')} placeholder="ET-03-XXXX" /></div>
            <div>
              <label className="label">Status</label>
              <select className="input-field" value={form.status} onChange={set('status')}>
                <option value="active">Active</option><option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-primary flex-1 py-2.5">Register Resident</button>
            <button type="button" onClick={() => setForm(EMPTY)} className="btn-secondary">Reset</button>
          </div>
        </form>
      </div>
    </div>
  )
}
