import { useState } from 'react'
import { useData } from '../../context/DataContext'
import Modal from '../../components/Modal'
import Table from '../../components/Table'
import { CheckCircle, XCircle } from 'lucide-react'

export default function AdminApprovals() {
  const { requests, updateRequestStatus } = useData()
  const [selected, setSelected] = useState(null)
  const [action, setAction] = useState('')
  const [note, setNote] = useState('')

  const pending = requests.filter(r => r.status === 'pending')

  const openModal = (req, act) => { setSelected(req); setAction(act); setNote('') }
  const handleConfirm = () => {
    updateRequestStatus(selected.id, action, note)
    setSelected(null)
  }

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
        <h2 className="font-display font-bold text-gray-900 dark:text-white">Approve / Reject Certificates</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{pending.length} pending request{pending.length !== 1 ? 's' : ''} awaiting review</p>
      </div>

      {pending.length === 0 ? (
        <div className="card p-12 text-center">
          <CheckCircle className="mx-auto mb-3 text-green-400" size={36} />
          <p className="font-medium text-gray-700 dark:text-gray-300">All caught up!</p>
          <p className="text-sm text-gray-400 mt-1">No pending requests to review.</p>
        </div>
      ) : (
        <Table
          columns={columns}
          data={pending}
          searchKeys={['residentName','type']}
          actions={row => (
            <div className="flex items-center gap-2 justify-end">
              <button onClick={() => openModal(row, 'approved')}
                className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors">
                <CheckCircle size={13}/> Approve
              </button>
              <button onClick={() => openModal(row, 'rejected')}
                className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                <XCircle size={13}/> Reject
              </button>
            </div>
          )}
        />
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`${action === 'approved' ? 'Approve' : 'Reject'} Request`} size="sm">
        {selected && (
          <div className="space-y-4">
            <div className={`p-3 rounded-lg text-sm ${action==='approved' ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300' : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'}`}>
              You are about to <strong>{action === 'approved' ? 'approve' : 'reject'}</strong> the <span className="capitalize">{selected.type}</span> certificate request from <strong>{selected.residentName}</strong>.
            </div>
            <div>
              <label className="label">Review Note (optional)</label>
              <textarea className="input-field" rows={3} placeholder="Add a note for the resident…" value={note} onChange={e => setNote(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <button onClick={handleConfirm} className={action==='approved' ? 'btn-success flex-1' : 'btn-danger flex-1'}>
                Confirm {action === 'approved' ? 'Approval' : 'Rejection'}
              </button>
              <button onClick={() => setSelected(null)} className="btn-secondary flex-1">Cancel</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
