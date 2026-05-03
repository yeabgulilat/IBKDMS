import { useState } from 'react'
import { useData } from '../../context/DataContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import { CheckCircle, XCircle, Eye } from 'lucide-react'

export default function ClerkRequests() {
  const { requests, updateRequestStatus } = useData()
  const [selected, setSelected] = useState(null)
  const [action, setAction] = useState('')
  const [note, setNote] = useState('')
  const [filter, setFilter] = useState('pending')

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter)

  const openAction = (req, act) => { setSelected(req); setAction(act); setNote('') }
  const handleConfirm = () => { updateRequestStatus(selected.id, action, note); setSelected(null) }

  const columns = [
    { key:'id', label:'Req. No.', render: v => `#${v}` },
    { key:'residentName', label:'Resident' },
    { key:'type', label:'Type', render: v => <span className="capitalize">{v}</span> },
    { key:'purpose', label:'Purpose' },
    { key:'submittedAt', label:'Submitted' },
    { key:'status', label:'Status', render: v => <span className={`badge-${v}`}>{v}</span> },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display font-bold text-gray-900 dark:text-white">Process Certificate Requests</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">Review and act on submitted requests</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['pending','all','approved','rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors border ${
              filter===s
                ? 'bg-primary-800 dark:bg-primary-600 text-white border-primary-800 dark:border-primary-600'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}>
            {s} ({s==='all'?requests.length:requests.filter(r=>r.status===s).length})
          </button>
        ))}
      </div>

      <Table
        columns={columns}
        data={filtered}
        searchKeys={['residentName','type','purpose']}
        actions={row => (
          <div className="flex items-center gap-1.5 justify-end">
            {row.status === 'pending' && (
              <>
                <button onClick={() => openAction(row,'approved')}
                  className="flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100 transition-colors">
                  <CheckCircle size={12}/> Approve
                </button>
                <button onClick={() => openAction(row,'rejected')}
                  className="flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 hover:bg-red-100 transition-colors">
                  <XCircle size={12}/> Reject
                </button>
              </>
            )}
          </div>
        )}
      />

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`${action==='approved'?'Approve':'Reject'} Request`} size="sm">
        {selected && (
          <div className="space-y-4">
            <div className={`p-3 rounded-lg text-sm ${action==='approved'?'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300':'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'}`}>
              <strong>{action==='approved'?'Approving':'Rejecting'}</strong> {selected.type} certificate for <strong>{selected.residentName}</strong>
            </div>
            <div>
              <label className="label">Note (optional)</label>
              <textarea className="input-field" rows={3} value={note} onChange={e=>setNote(e.target.value)} placeholder="Add a review note…" />
            </div>
            <div className="flex gap-3">
              <button onClick={handleConfirm} className={action==='approved'?'btn-success flex-1':'btn-danger flex-1'}>
                Confirm {action==='approved'?'Approval':'Rejection'}
              </button>
              <button onClick={()=>setSelected(null)} className="btn-secondary flex-1">Cancel</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
