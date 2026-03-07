import { useEffect, useMemo, useState } from 'react'
import { Header } from './components/Header'
import { TimetableForm } from './components/TimetableForm'
import { FilterBar } from './components/FilterBar'
import { TimetableGrid } from './components/TimetableGrid'
import { ConflictPanel } from './components/ConflictPanel'
import { ExportPanel } from './components/ExportPanel'
import { ProjectControls } from './components/ProjectControls'
import { EMPTY_ENTRY, SAMPLE_ENTRIES } from './utils/constants'
import { applyFilters, buildLatex, detectConflicts, exportToExcel, parseImportFile, validateEntry } from './utils/timetable'

const STORAGE_KEY = 'timetable-project-v1'

export default function App() {
  const [entries, setEntries] = useState([])
  const [draft, setDraft] = useState(EMPTY_ENTRY)
  const [editId, setEditId] = useState(null)
  const [formError, setFormError] = useState('')
  const [conflicts, setConflicts] = useState([])
  const [filters, setFilters] = useState({ subject: '', teacher: '', classGroup: '', room: '' })
  const [view, setView] = useState('master')
  const [search, setSearch] = useState('')
  const [latexMode, setLatexMode] = useState('document')
  const [compileError, setCompileError] = useState('')
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY)
    if (cached) {
      setEntries(JSON.parse(cached))
    } else {
      setEntries(SAMPLE_ENTRIES)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ENTRIES))
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const filteredEntries = useMemo(() => {
    let data = applyFilters(entries, filters)
    if (search.trim()) {
      const needle = search.toLowerCase()
      data = data.filter((entry) => Object.values(entry).join(' ').toLowerCase().includes(needle))
    }
    if (view === 'class' && filters.classGroup) data = data.filter((entry) => entry.classGroup === filters.classGroup)
    if (view === 'teacher' && filters.teacher) data = data.filter((entry) => entry.teacher === filters.teacher)
    if (view === 'room' && filters.room) data = data.filter((entry) => entry.room === filters.room)
    return data
  }, [entries, filters, search, view])

  const latex = useMemo(() => buildLatex(filteredEntries, latexMode), [filteredEntries, latexMode])

  const handleSubmit = (event) => {
    event.preventDefault()
    const error = validateEntry(draft)
    if (error) {
      setFormError(error)
      return
    }

    if (editId) {
      setEntries((prev) => prev.map((item) => (item.id === editId ? { ...draft, id: editId } : item)))
      setEditId(null)
    } else {
      setEntries((prev) => [...prev, { ...draft, id: crypto.randomUUID() }])
    }

    setDraft(EMPTY_ENTRY)
    setFormError('')
  }

  const handleImport = async (file) => {
    if (!file) return
    try {
      const imported = await parseImportFile(file)
      const valid = imported.filter((item) => !validateEntry(item))
      setEntries((prev) => [...prev, ...valid])
    } catch {
      setCompileError('Import failed. Ensure columns include Subject, Teacher, Class, Room, Day, Start Time, End Time.')
    }
  }

  const handleMove = (entryId, day, hour) => {
    setEntries((prev) => prev.map((entry) => (entry.id === entryId ? { ...entry, day, startTime: hour, endTime: `${String(Number(hour.slice(0, 2)) + 1).padStart(2, '0')}:00` } : entry)))
  }

  const downloadFile = (content, fileName, type) => {
    const blob = new Blob([content], { type })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportPdf = async () => {
    setCompileError('')
    try {
      const response = await fetch('/api/compile-latex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ latex })
      })
      const data = await response.json()
      if (!response.ok) {
        setCompileError(data.error || 'PDF compilation failed.')
        return
      }
      const bytes = Uint8Array.from(atob(data.pdfBase64), (char) => char.charCodeAt(0))
      downloadFile(bytes, 'timetable.pdf', 'application/pdf')
    } catch {
      setCompileError('PDF export failed. Ensure backend is running and LaTeX engine is installed.')
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
        <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode((prev) => !prev)} />
        <FilterBar entries={entries} filters={filters} setFilters={setFilters} view={view} setView={setView} search={search} setSearch={setSearch} />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-1">
            <TimetableForm draft={draft} setDraft={setDraft} onSubmit={handleSubmit} editId={editId} error={formError} />
            <ProjectControls onImport={handleImport} onSave={() => localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))} onLoad={() => setEntries(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))} onReset={() => setEntries([])} />
            <ConflictPanel conflicts={conflicts} onCheck={() => setConflicts(detectConflicts(entries))} />
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
              <h3 className="mb-2 font-semibold">LaTeX Mode</h3>
              <select value={latexMode} onChange={(e) => setLatexMode(e.target.value)} className="w-full rounded-lg border border-slate-300 p-2 dark:border-slate-700 dark:bg-slate-800">
                <option value="document">Full document</option>
                <option value="table">Table only</option>
              </select>
            </div>
          </div>
          <div className="space-y-4 lg:col-span-2">
            <TimetableGrid entries={filteredEntries} onEdit={(entry) => { setDraft(entry); setEditId(entry.id) }} onDelete={(id) => setEntries((prev) => prev.filter((item) => item.id !== id))} onMove={handleMove} />
            <ExportPanel
              latex={latex}
              compileError={compileError}
              onCopyLatex={() => navigator.clipboard.writeText(latex)}
              onDownloadLatex={() => downloadFile(latex, 'timetable.tex', 'text/plain')}
              onExportExcel={() => exportToExcel(filteredEntries)}
              onExportPdf={exportPdf}
            />
          </div>
        </div>
      </div>
    </main>
  )
}
