import { useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import Table from '../../components/Table'
import Modal from '../../components/Modal'
import { Heart, Scissors, CheckCircle, XCircle } from 'lucide-react'

const EMPTY_MARRIAGE = {
  husbandName: '', wifeName: '', husbandId: '', wifeId: '',
  date: '', witnessName: '', witnessPhone: '', kebele: '03',
}
const EMPTY_DIVORCE = {
  partner1: '', partner2: '', partner1Id: '', partner2Id: '',
  date: '', reason: '', kebele: '03',
}

export default function ClerkMarriageDivorce() {
  const { user } = useAuth()
  const { marriages, addMarriage, divorces, addDivorce } = useData()

  const [tab, setTab] = useState('marriage') // 'marriage' | 'divorce'
  const [modalType, setModalType] = useState(null) // 'marriage' | 'divorce'
  const [form, setForm] = useState(EMPTY_MARRIAGE)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(null)

  const set = k => e => { setForm(f => ({ ...f, [k]: e.target.value })); setErrors(e => ({ ...e, [k]: '' })) }

  const openModal = (type) => {
    setModalType(type)
    setForm(type === 'marriage' ? EMPTY_MARRIAGE : EMPTY_DIVORCE)
    setErrors({})
    setSuccess(null)
  }

  const validate = () => {
    const e = {}
    if (modalType === 'marriage') {
      if (!form.husbandName.trim()) e.husbandName = 'Required'
      if (!form.wifeName.trim()) e.wifeName = 'Required'
      if (!form.date) e.date = 'Required'
      if (!form.witnessName.trim()) e.witnessName = 'Required'
    } else {
      if (!form.partner1.trim()) e.partner1 = 'Required'
      if (!form.partner2.trim()) e.partner2 = 'Required'
      if (!form.date) e.date = 'Required'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    if (modalType === 'marriage') {
      addMarriage({ ...form, registeredBy: user?.name })
    } else {
      addDivorce({ ...form, registeredBy: user?.name })
    }
    setSuccess(modalType)
    setModalType(null)
  }

  const mCols = [
    { key: 'id', label: 'Reg. No.', render: v => `#${v}` },
    { key: 'husbandName', label: 'Husband' },
    { key: 'wifeName', label: 'Wife' },
    { key: 'date', label: 'Date' },
    { key: 'witnessName', label: 'Witness' },
    { key: 'status', label: 'Status', render: v => <span className={`badge-${v === 'approved' ? 'approved' : v === 'rejected' ? 'rejected' : 'pending'}`}>{v}</span> },
    { key: 'registeredBy', label: 'Recorded By' },
  ]
  const dCols = [
    { key: 'id', label: 'Reg. No.', render: v => `#${v}` },
    { key: 'partner1', label: 'Partner 1' },
    { key: 'partner2', label: 'Partner 2' },
    { key: 'date', label: 'Date' },
    { key: 'reason', label: 'Reason', render: v => v || '—' },
    { key: 'status', label: 'Status', render: v => <span className={`badge-${v === 'approved' ? 'approved' : v === 'rejected' ? 'rejected' : 'pending'}`}>{v}</span> },
    { key: 'registeredBy', label: 'Recorded By' },
  ]

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white">Marriage & Divorce Registration</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Record and manage civil status events</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => openModal('marriage')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-pink-600 hover:bg-pink-700 text-white transition-all active:scale-95">
            <Heart size={15} /> Register Marriage
          </button>
          <button onClick={() => openModal('divorce')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-amber-600 hover:bg-amber-700 text-white transition-all active:scale-95">
            <Scissors size={15} /> Register Divorce
          </button>
        </div>
      </div>

      {/* Success banner */}
      {success && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-sm">
          <CheckCircle size={16} />
          {success === 'marriage' ? 'Marriage' : 'Divorce'} record submitted successfully and pending approval.
          <button onClick={() => setSuccess(null)} className="ml-auto text-green-500 hover:text-green-700 dark:hover:text-green-300">✕</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2">
        {[
          { key: 'marriage', label: `Marriages (${marriages.length})`, icon: Heart, color: tab === 'marriage' ? 'bg-pink-700 text-white border-pink-700' : '' },
          { key: 'divorce',  label: `Divorces (${divorces.length})`,   icon: Scissors, color: tab === 'divorce' ? 'bg-amber-700 text-white border-amber-700' : '' },
        ].map(({ key, label, icon: Icon, color }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors
              ${color || 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
            <Icon size={14} />{label}
          </button>
        ))}
      </div>

      {/* Tables */}
      {tab === 'marriage' ? (
        <Table columns={mCols} data={marriages} searchKeys={['husbandName', 'wifeName', 'witnessName']} />
      ) : (
        <Table columns={dCols} data={divorces} searchKeys={['partner1', 'partner2', 'reason']} />
      )}

      {/* Marriage Modal */}
      <Modal open={modalType === 'marriage'} onClose={() => setModalType(null)} title="Register Marriage" size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Husband's Full Name *</label>
              <input className={`input-field ${errors.husbandName ? 'border-red-400 dark:border-red-600' : ''}`}
                value={form.husbandName} onChange={set('husbandName')} placeholder="Full name" />
              {errors.husbandName && <p className="text-xs text-red-500 mt-1">{errors.husbandName}</p>}
            </div>
            <div>
              <label className="label">Wife's Full Name *</label>
              <input className={`input-field ${errors.wifeName ? 'border-red-400 dark:border-red-600' : ''}`}
                value={form.wifeName} onChange={set('wifeName')} placeholder="Full name" />
              {errors.wifeName && <p className="text-xs text-red-500 mt-1">{errors.wifeName}</p>}
            </div>
            <div>
              <label className="label">Husband ID / File No.</label>
              <input className="input-field" value={form.husbandId} onChange={set('husbandId')} placeholder="ET-03-XXXX" />
            </div>
            <div>
              <label className="label">Wife ID / File No.</label>
              <input className="input-field" value={form.wifeId} onChange={set('wifeId')} placeholder="ET-03-XXXX" />
            </div>
            <div>
              <label className="label">Date of Marriage *</label>
              <input className={`input-field ${errors.date ? 'border-red-400 dark:border-red-600' : ''}`}
                type="date" value={form.date} onChange={set('date')} />
              {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
            </div>
            <div>
              <label className="label">Kebele</label>
              <input className="input-field" value={form.kebele} onChange={set('kebele')} />
            </div>
          </div>
          <div className="border-t border-gray-100 dark:border-gray-700 pt-3">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-3">Witness Information</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Witness Full Name *</label>
                <input className={`input-field ${errors.witnessName ? 'border-red-400 dark:border-red-600' : ''}`}
                  value={form.witnessName} onChange={set('witnessName')} placeholder="Witness name" />
                {errors.witnessName && <p className="text-xs text-red-500 mt-1">{errors.witnessName}</p>}
              </div>
              <div>
                <label className="label">Witness Phone</label>
                <input className="input-field" value={form.witnessPhone} onChange={set('witnessPhone')} placeholder="09XXXXXXXX" />
              </div>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex-1 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-medium rounded-lg text-sm transition-all active:scale-95">
              Register Marriage
            </button>
            <button type="button" onClick={() => setModalType(null)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      {/* Divorce Modal */}
      <Modal open={modalType === 'divorce'} onClose={() => setModalType(null)} title="Register Divorce" size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Partner 1 Full Name *</label>
              <input className={`input-field ${errors.partner1 ? 'border-red-400 dark:border-red-600' : ''}`}
                value={form.partner1} onChange={set('partner1')} placeholder="Full name" />
              {errors.partner1 && <p className="text-xs text-red-500 mt-1">{errors.partner1}</p>}
            </div>
            <div>
              <label className="label">Partner 2 Full Name *</label>
              <input className={`input-field ${errors.partner2 ? 'border-red-400 dark:border-red-600' : ''}`}
                value={form.partner2} onChange={set('partner2')} placeholder="Full name" />
              {errors.partner2 && <p className="text-xs text-red-500 mt-1">{errors.partner2}</p>}
            </div>
            <div>
              <label className="label">Partner 1 ID / File No.</label>
              <input className="input-field" value={form.partner1Id} onChange={set('partner1Id')} placeholder="ET-03-XXXX" />
            </div>
            <div>
              <label className="label">Partner 2 ID / File No.</label>
              <input className="input-field" value={form.partner2Id} onChange={set('partner2Id')} placeholder="ET-03-XXXX" />
            </div>
            <div>
              <label className="label">Date of Divorce *</label>
              <input className={`input-field ${errors.date ? 'border-red-400 dark:border-red-600' : ''}`}
                type="date" value={form.date} onChange={set('date')} />
              {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
            </div>
            <div>
              <label className="label">Kebele</label>
              <input className="input-field" value={form.kebele} onChange={set('kebele')} />
            </div>
          </div>
          <div>
            <label className="label">Reason for Divorce (optional)</label>
            <textarea className="input-field" rows={2} value={form.reason} onChange={set('reason')}
              placeholder="e.g. Mutual consent, Court order…" />
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg text-sm transition-all active:scale-95">
              Register Divorce
            </button>
            <button type="button" onClick={() => setModalType(null)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
