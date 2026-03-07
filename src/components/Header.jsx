import { CalendarDays } from 'lucide-react'

export function Header({ darkMode, onToggleDarkMode }) {
  return (
    <header className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-600 p-2 text-white"><CalendarDays /></div>
          <div>
            <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Timetable to Excel, LaTeX, and PDF Generator</h1>
            <p className="text-sm text-slate-500 dark:text-slate-300">Professional schedule design, validation, and export toolkit.</p>
          </div>
        </div>
        <button className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium dark:bg-slate-800 dark:text-slate-100" onClick={onToggleDarkMode}>
          {darkMode ? 'Light mode' : 'Dark mode'}
        </button>
      </div>
    </header>
  )
}
