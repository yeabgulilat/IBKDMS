import { useState } from 'react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import { Heart, Scissors, CheckCircle, Clock, Download, XCircle } from 'lucide-react'
import Modal from '../../components/Modal'

export default function ResidentCivilStatus() {
  const { user } = useAuth()
  const { marriages, addMarriage, divorces, addDivorce } = useData()
  const [tab, setTab] = useState('marriage')
  const [modalType, setModalType] = useState(null)
  const [downloading, setDownloading] = useState(null)
  const [success, setSuccess] = useState(null)

  // Marriage request form
  const [mForm, setMForm] = useState({ spouseName: '', date: '', purpose: '', kebele: user?.kebele || '03' })
  // Divorce request form
  const [dForm, setDForm] = useState({ spouseName: '', date: '', purpose: '', kebele: user?.kebele || '03' })

  const [mErrors, setMErrors] = useState({})
  const [dErrors, setDErrors] = useState({})

  const setM = k => e => { setMForm(f => ({ ...f, [k]: e.target.value })); setMErrors(e => ({ ...e, [k]: '' })) }
  const setD = k => e => { setDForm(f => ({ ...f, [k]: e.target.value })); setDErrors(e => ({ ...e, [k]: '' })) }

  const validateM = () => {
    const e = {}
    if (!mForm.spouseName.trim()) e.spouseName = 'Required'
    if (!mForm.date) e.date = 'Required'
    if (!mForm.purpose.trim()) e.purpose = 'Required'
    setMErrors(e); return Object.keys(e).length === 0
  }
  const validateD = () => {
    const e = {}
    if (!dForm.spouseName.trim()) e.spouseName = 'Required'
    if (!dForm.date) e.date = 'Required'
    if (!dForm.purpose.trim()) e.purpose = 'Required'
    setDErrors(e); return Object.keys(e).length === 0
  }

  const handleMarriageSubmit = (e) => {
    e.preventDefault()
    if (!validateM()) return
    addMarriage({
      husbandName: user?.name,
      wifeName: mForm.spouseName,
      date: mForm.date,
      purpose: mForm.purpose,
      kebele: mForm.kebele,
      witnessName: '',
      witnessPhone: '',
      registeredBy: user?.name,
      submittedByResident: true,
    })
    setMForm({ spouseName: '', date: '', purpose: '', kebele: user?.kebele || '03' })
    setModalType(null)
    setSuccess('marriage')
  }

  const handleDivorceSubmit = (e) => {
    e.preventDefault()
    if (!validateD()) return
    addDivorce({
      partner1: user?.name,
      partner2: dForm.spouseName,
      date: dForm.date,
      reason: dForm.purpose,
      kebele: dForm.kebele,
      registeredBy: user?.name,
      submittedByResident: true,
    })
    setDForm({ spouseName: '', date: '', purpose: '', kebele: user?.kebele || '03' })
    setModalType(null)
    setSuccess('divorce')
  }

  const statusIcon = (s) => {
    if (s === 'approved') return <CheckCircle size={16} className="text-green-500" />
    if (s === 'rejected') return <XCircle size={16} className="text-red-500" />
    return <Clock size={16} className="text-amber-500" />
  }

  // Show all records involving the current user (by name match for demo)
  const myMarriages = marriages.filter(m =>
    m.husbandName === user?.name || m.wifeName === user?.name
  )
  const myDivorces = divorces.filter(d =>
    d.partner1 === user?.name || d.partner2 === user?.name
  )

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-display font-bold text-gray-900 dark:text-white">Civil Status Certificates</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Request marriage or divorce certificates</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setModalType('marriage')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-pink-600 hover:bg-pink-700 text-white transition-all active:scale-95">
            <Heart size={14} /> Request Marriage Cert.
          </button>
          <button onClick={() => setModalType('divorce')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-amber-600 hover:bg-amber-700 text-white transition-all active:scale-95">
            <Scissors size={14} /> Request Divorce Cert.
          </button>
        </div>
      </div>

      {/* Success */}
      {success && (
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 text-sm">
          <CheckCircle size={16} />
          Your {success} certificate request has been submitted and is pending review.
          <button onClick={() => setSuccess(null)} className="ml-auto text-green-500 hover:text-green-700 dark:hover:text-green-300">✕</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2">
        {[
          { key: 'marriage', label: `My Marriages (${myMarriages.length})`, icon: Heart },
          { key: 'divorce',  label: `My Divorces (${myDivorces.length})`,   icon: Scissors },
        ].map(({ key, label, icon: Icon }) => (
          <button key={key} onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors
              ${tab === key
                ? key === 'marriage' ? 'bg-pink-700 text-white border-pink-700' : 'bg-amber-700 text-white border-amber-700'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
            <Icon size={14} />{label}
          </button>
        ))}
      </div>

      {/* Records */}
      {tab === 'marriage' ? (
        <div className="space-y-3">
          {myMarriages.length === 0 ? (
            <div className="card p-10 text-center">
              <Heart className="mx-auto mb-2 text-pink-300 dark:text-pink-700" size={28} />
              <p className="text-sm text-gray-400">No marriage certificates on record.</p>
              <button onClick={() => setModalType('marriage')} className="mt-3 text-xs text-pink-600 dark:text-pink-400 hover:underline">Request one →</button>
            </div>
          ) : myMarriages.map(m => (
            <div key={m.id} className="card p-4">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  {statusIcon(m.status)}
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">Marriage Certificate</p>
                    <p className="text-xs text-gray-400">{m.husbandName} & {m.wifeName} · {m.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge-${m.status === 'approved' ? 'approved' : m.status === 'rejected' ? 'rejected' : 'pending'}`}>{m.status}</span>
                  {m.status === 'approved' && (
                    <button onClick={() => setDownloading({ ...m, certType: 'Marriage' })}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-pink-50 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400 hover:bg-pink-100 transition-colors">
                      <Download size={12} /> Download
                    </button>
                  )}
                </div>
              </div>
              {m.note && (
                <p className={`mt-2 text-xs px-3 py-1.5 rounded-lg ${m.status === 'rejected' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'}`}>
                  Note: {m.note}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {myDivorces.length === 0 ? (
            <div className="card p-10 text-center">
              <Scissors className="mx-auto mb-2 text-amber-300 dark:text-amber-700" size={28} />
              <p className="text-sm text-gray-400">No divorce certificates on record.</p>
            </div>
          ) : myDivorces.map(d => (
            <div key={d.id} className="card p-4">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  {statusIcon(d.status)}
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white text-sm">Divorce Certificate</p>
                    <p className="text-xs text-gray-400">{d.partner1} & {d.partner2} · {d.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge-${d.status === 'approved' ? 'approved' : d.status === 'rejected' ? 'rejected' : 'pending'}`}>{d.status}</span>
                  {d.status === 'approved' && (
                    <button onClick={() => setDownloading({ ...d, certType: 'Divorce' })}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 hover:bg-amber-100 transition-colors">
                      <Download size={12} /> Download
                    </button>
                  )}
                </div>
              </div>
              {d.note && (
                <p className={`mt-2 text-xs px-3 py-1.5 rounded-lg ${d.status === 'rejected' ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400' : 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'}`}>
                  Note: {d.note}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Marriage Request Modal */}
      <Modal open={modalType === 'marriage'} onClose={() => setModalType(null)} title="Request Marriage Certificate" size="md">
        <form onSubmit={handleMarriageSubmit} className="space-y-4">
          <div className="bg-pink-50 dark:bg-pink-900/10 border border-pink-100 dark:border-pink-900/40 rounded-xl p-3 text-xs text-pink-800 dark:text-pink-300">
            This request will be reviewed by the kebele clerk and approved by the administrator.
          </div>
          <div>
            <label className="label">Your Name</label>
            <input className="input-field bg-gray-50 dark:bg-gray-800" value={user?.name} disabled />
          </div>
          <div>
            <label className="label">Spouse's Full Name *</label>
            <input className={`input-field ${mErrors.spouseName ? 'border-red-400 dark:border-red-600' : ''}`}
              value={mForm.spouseName} onChange={setM('spouseName')} placeholder="Spouse's full name" />
            {mErrors.spouseName && <p className="text-xs text-red-500 mt-1">{mErrors.spouseName}</p>}
          </div>
          <div>
            <label className="label">Date of Marriage *</label>
            <input className={`input-field ${mErrors.date ? 'border-red-400 dark:border-red-600' : ''}`}
              type="date" value={mForm.date} onChange={setM('date')} />
            {mErrors.date && <p className="text-xs text-red-500 mt-1">{mErrors.date}</p>}
          </div>
          <div>
            <label className="label">Purpose of Request *</label>
            <input className={`input-field ${mErrors.purpose ? 'border-red-400 dark:border-red-600' : ''}`}
              value={mForm.purpose} onChange={setM('purpose')} placeholder="e.g. Passport application, Bank account" />
            {mErrors.purpose && <p className="text-xs text-red-500 mt-1">{mErrors.purpose}</p>}
          </div>
          <div className="flex gap-3 pt-1">
            <button type="submit" className="flex-1 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-medium rounded-lg text-sm transition-all active:scale-95">
              Submit Request
            </button>
            <button type="button" onClick={() => setModalType(null)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      {/* Divorce Request Modal */}
      <Modal open={modalType === 'divorce'} onClose={() => setModalType(null)} title="Request Divorce Certificate" size="md">
        <form onSubmit={handleDivorceSubmit} className="space-y-4">
          <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/40 rounded-xl p-3 text-xs text-amber-800 dark:text-amber-300">
            This request will be reviewed by the kebele clerk and approved by the administrator.
          </div>
          <div>
            <label className="label">Your Name</label>
            <input className="input-field bg-gray-50 dark:bg-gray-800" value={user?.name} disabled />
          </div>
          <div>
            <label className="label">Former Spouse's Full Name *</label>
            <input className={`input-field ${dErrors.spouseName ? 'border-red-400 dark:border-red-600' : ''}`}
              value={dForm.spouseName} onChange={setD('spouseName')} placeholder="Former spouse's full name" />
            {dErrors.spouseName && <p className="text-xs text-red-500 mt-1">{dErrors.spouseName}</p>}
          </div>
          <div>
            <label className="label">Date of Divorce *</label>
            <input className={`input-field ${dErrors.date ? 'border-red-400 dark:border-red-600' : ''}`}
              type="date" value={dForm.date} onChange={setD('date')} />
            {dErrors.date && <p className="text-xs text-red-500 mt-1">{dErrors.date}</p>}
          </div>
          <div>
            <label className="label">Purpose of Request *</label>
            <input className={`input-field ${dErrors.purpose ? 'border-red-400 dark:border-red-600' : ''}`}
              value={dForm.purpose} onChange={setD('purpose')} placeholder="e.g. Re-marriage, Legal settlement" />
            {dErrors.purpose && <p className="text-xs text-red-500 mt-1">{dErrors.purpose}</p>}
          </div>
          <div className="flex gap-3 pt-1">
            <button type="submit" className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg text-sm transition-all active:scale-95">
              Submit Request
            </button>
            <button type="button" onClick={() => setModalType(null)} className="btn-secondary flex-1">Cancel</button>
          </div>
        </form>
      </Modal>

      {/* Download Modal */}
      <Modal open={!!downloading} onClose={() => setDownloading(null)} title="Download Certificate" size="sm">
        {downloading && (
          <div className="space-y-4 text-center">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto ${downloading.certType === 'Marriage' ? 'bg-pink-100 dark:bg-pink-900/30' : 'bg-amber-100 dark:bg-amber-900/30'}`}>
              {downloading.certType === 'Marriage'
                ? <Heart className="text-pink-600 dark:text-pink-400" size={26} />
                : <Scissors className="text-amber-600 dark:text-amber-400" size={26} />}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">{downloading.certType} Certificate</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Approved · PDF format</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 text-left text-sm space-y-1.5">
              {downloading.certType === 'Marriage' ? (
                <>
                  <div className="flex justify-between"><span className="text-gray-500">Husband</span><span className="font-medium">{downloading.husbandName}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Wife</span><span className="font-medium">{downloading.wifeName}</span></div>
                </>
              ) : (
                <>
                  <div className="flex justify-between"><span className="text-gray-500">Partner 1</span><span className="font-medium">{downloading.partner1}</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Partner 2</span><span className="font-medium">{downloading.partner2}</span></div>
                </>
              )}
              <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-medium">{downloading.date}</span></div>
            </div>
            <button onClick={() => { alert('In a live system, the certificate PDF would download here.'); setDownloading(null) }}
              className={`w-full py-2.5 font-medium rounded-lg text-sm text-white transition-all flex items-center justify-center gap-2 active:scale-95 ${downloading.certType === 'Marriage' ? 'bg-pink-600 hover:bg-pink-700' : 'bg-amber-600 hover:bg-amber-700'}`}>
              <Download size={15} /> Download PDF
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}
