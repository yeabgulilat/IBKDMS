import { useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import { CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ResidentRequest() {
  const { addRequest } = useData()
  const { user } = useAuth()
  const [form, setForm] = useState({ type:'birth', purpose:'', additionalInfo:'' })
  const [submitted, setSubmitted] = useState(false)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    addRequest({
      residentId: user?.id,
      residentName: user?.name,
      ...form,
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto mt-8">
        <div className="card p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-600 dark:text-green-400" size={28}/>
          </div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white mb-2">Request Submitted!</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Your <span className="capitalize font-medium">{form.type}</span> certificate request has been submitted successfully. You will be notified once it has been reviewed.
          </p>
          <div className="flex gap-3">
            <Link to="/resident/status" className="btn-primary flex-1">View Status</Link>
            <button onClick={() => { setForm({ type:'birth', purpose:'', additionalInfo:'' }); setSubmitted(false) }}
              className="btn-secondary flex-1">New Request</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-5">
        <h2 className="font-display font-bold text-gray-900 dark:text-white">Request a Certificate</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Fill in the form below to submit your certificate request.</p>
      </div>

      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Certificate type */}
          <div>
            <label className="label">Certificate Type</label>
            <div className="grid grid-cols-3 gap-3 mt-1">
              {['birth','death','residency'].map(t => (
                <button key={t} type="button" onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`py-3 px-2 rounded-xl border text-sm font-medium capitalize transition-all ${
                    form.type === t
                      ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-800 dark:text-primary-300'
                      : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Purpose */}
          <div>
            <label className="label">Purpose of Request</label>
            <input className="input-field" required value={form.purpose} onChange={set('purpose')}
              placeholder="e.g. School enrollment, Bank account opening…" />
          </div>

          {/* Additional info */}
          <div>
            <label className="label">Additional Information (optional)</label>
            <textarea className="input-field" rows={3} value={form.additionalInfo} onChange={set('additionalInfo')}
              placeholder="Any extra details the clerk may need…" />
          </div>

          {/* Resident info summary */}
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">Request By</p>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Name</span>
                <span className="font-medium text-gray-900 dark:text-white">{user?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Kebele</span>
                <span className="font-medium text-gray-900 dark:text-white">Kebele {user?.kebele}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">House No.</span>
                <span className="font-medium text-gray-900 dark:text-white">{user?.houseNo || 'N/A'}</span>
              </div>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full py-3">Submit Request</button>
        </form>
      </div>
    </div>
  )
}
