export function ExportPanel({ latex, onCopyLatex, onDownloadLatex, onExportExcel, onExportPdf, compileError }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Import / Export</h2>
      <div className="mb-3 flex flex-wrap gap-2">
        <button onClick={onExportExcel} className="rounded-lg bg-emerald-600 px-3 py-2 text-sm text-white">Export Excel</button>
        <button onClick={onDownloadLatex} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm text-white">Export LaTeX</button>
        <button onClick={onCopyLatex} className="rounded-lg bg-slate-600 px-3 py-2 text-sm text-white">Copy LaTeX</button>
        <button onClick={onExportPdf} className="rounded-lg bg-rose-600 px-3 py-2 text-sm text-white">Export PDF</button>
      </div>
      {compileError && <p className="mb-2 rounded-lg bg-rose-50 p-2 text-sm text-rose-700">{compileError}</p>}
      <textarea value={latex} readOnly className="h-56 w-full rounded-lg border border-slate-300 p-3 font-mono text-xs dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
    </section>
  )
}
