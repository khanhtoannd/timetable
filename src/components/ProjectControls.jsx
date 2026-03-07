export function ProjectControls({ onImport, onSave, onLoad, onReset }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Project Controls</h2>
      <div className="flex flex-wrap gap-2">
        <label className="cursor-pointer rounded-lg bg-sky-600 px-3 py-2 text-sm text-white">
          Import CSV/Excel
          <input type="file" accept=".csv,.xlsx,.xls" className="hidden" onChange={(e) => onImport(e.target.files?.[0])} />
        </label>
        <button onClick={onSave} className="rounded-lg bg-slate-700 px-3 py-2 text-sm text-white">Save Project</button>
        <button onClick={onLoad} className="rounded-lg bg-slate-600 px-3 py-2 text-sm text-white">Load Project</button>
        <button onClick={onReset} className="rounded-lg bg-rose-500 px-3 py-2 text-sm text-white">Reset</button>
      </div>
    </section>
  )
}
