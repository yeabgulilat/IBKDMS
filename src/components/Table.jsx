import { useState } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Table({ columns, data, searchKeys = [], actions, emptyMsg = 'No records found.' }) {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const PER_PAGE = 8

  const filtered = data.filter(row =>
    searchKeys.length === 0 || searchKeys.some(k => String(row[k] ?? '').toLowerCase().includes(search.toLowerCase()))
  )
  const total = Math.ceil(filtered.length / PER_PAGE)
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  return (
    <div className="card overflow-hidden">
      {searchKeys.length > 0 && (
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
          <div className="relative max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input-field pl-8 py-1.5 text-sm" placeholder="Search..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1) }} />
          </div>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/60">
              {columns.map(c => (
                <th key={c.key} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{c.label}</th>
              ))}
              {actions && <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
            {paged.length === 0 ? (
              <tr><td colSpan={columns.length + (actions ? 1 : 0)} className="text-center py-10 text-gray-400 dark:text-gray-500">{emptyMsg}</td></tr>
            ) : paged.map((row, i) => (
              <tr key={row.id ?? i} className="hover:bg-gray-50/60 dark:hover:bg-gray-700/30 transition-colors">
                {columns.map(c => (
                  <td key={c.key} className="px-4 py-3 text-gray-700 dark:text-gray-300">
                    {c.render ? c.render(row[c.key], row) : row[c.key]}
                  </td>
                ))}
                {actions && <td className="px-4 py-3 text-right">{actions(row)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {total > 1 && (
        <div className="px-4 py-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 transition"><ChevronLeft size={16} /></button>
            <span className="px-2">Page {page} of {total}</span>
            <button onClick={() => setPage(p => Math.min(total, p + 1))} disabled={page === total} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-40 transition"><ChevronRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  )
}
