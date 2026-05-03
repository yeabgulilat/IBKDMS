import { useState } from 'react'
import { useData } from '../../context/DataContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import { Eye } from 'lucide-react'

export default function AdminRequests() {
  const { requests } = useData()
  const [viewing, setViewing] = useState(null)
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? requests : requests.filter(r => r.status === filter)

  const columns = [
    { key:'id', label:'Req. No.', render: v => `#${v}` },
    { key:'residentName', label:'Resident' },
    { key:'type', label:'Type', render: v => <span className="capitalize">{v}</span> },
    { key:'purpose', label:'Purpose' },
    { key:'submittedAt', label:'Submitted' },
    { key:'status', label:'Status', render: v => <span className={`badge-${v}`}>{v}</span> },
    { key:'reviewedAt', label:'Reviewed', render: v => v || '—' },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display font-bold text-gray-900 dark:text-white">Certificate Requests</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">All requests across the kebele</p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['all','pending','approved','rejected'].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors border ${
              filter===s
                ? 'bg-primary-800 dark:bg-primary-600 text-white border-primary-800 dark:border-primary-600'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}>
            {s} {s==='all' ? `(${requests.length})` : `(${requests.filter(r=>r.status===s).length})`}
          </button>
        ))}
      </div>

      <Table
        columns={columns}
        data={filtered}
        searchKeys={['residentName','type','purpose']}
        actions={row => (
          <button onClick={() => setViewing(row)} className="p-1.5 rounded text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <Eye size={15}/>
          </button>
        )}
      />

      <Modal open={!!viewing} onClose={() => setViewing(null)} title="Request Details" size="sm">
        {viewing && (
          <div className="space-y-3 text-sm">
            {[
              ['Request No.', `#${viewing.id}`],
              ['Resident', viewing.residentName],
              ['Type', viewing.type],
              ['Purpose', viewing.purpose],
              ['Status', viewing.status],
              ['Submitted', viewing.submittedAt],
              ['Reviewed', viewing.reviewedAt || 'Not yet reviewed'],
              ['Review Note', viewing.reviewNote || '—'],
            ].map(([k,v]) => (
              <div key={k} className="flex justify-between border-b border-gray-50 dark:border-gray-700/50 pb-2 last:border-0">
                <span className="text-gray-500 dark:text-gray-400">{k}</span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">{v}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  )
}
