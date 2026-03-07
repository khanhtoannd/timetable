export function ConflictPanel({ conflicts, onCheck }) {
  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Conflict Checker</h2>
        <button onClick={onCheck} className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white">Check Conflicts</button>
      </div>
      {conflicts.length === 0 ? <p className="text-sm text-emerald-600">No conflicts detected.</p> : (
        <ul className="space-y-2 text-sm">
          {conflicts.map((conflict, index) => (
            <li key={`${conflict.type}-${index}`} className="rounded-lg bg-rose-50 p-2 text-rose-700">
              <strong>{conflict.type}:</strong> {conflict.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
