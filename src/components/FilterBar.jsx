export function FilterBar({ entries, filters, setFilters, view, setView, search, setSearch }) {
  const options = {
    subject: [...new Set(entries.map((entry) => entry.subject))],
    teacher: [...new Set(entries.map((entry) => entry.teacher))],
    classGroup: [...new Set(entries.map((entry) => entry.classGroup))],
    room: [...new Set(entries.map((entry) => entry.room))]
  }

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-6">
        {Object.entries(options).map(([key, list]) => (
          <label key={key} className="text-xs font-medium uppercase text-slate-500">{key}
            <select value={filters[key]} onChange={(e) => setFilters((prev) => ({ ...prev, [key]: e.target.value }))} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
              <option value="">All</option>
              {list.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        ))}
        <label className="text-xs font-medium uppercase text-slate-500">View
          <select value={view} onChange={(e) => setView(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
            {['master', 'class', 'teacher', 'room'].map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="col-span-2 text-xs font-medium uppercase text-slate-500 md:col-span-1">Search
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="mt-1 w-full rounded-lg border border-slate-300 px-2 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
        </label>
      </div>
    </section>
  )
}
