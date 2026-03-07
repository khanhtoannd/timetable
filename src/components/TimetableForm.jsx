import { EMPTY_ENTRY } from '../utils/constants'

export function TimetableForm({ draft, setDraft, onSubmit, editId, error }) {
  const handleChange = (event) => setDraft((prev) => ({ ...prev, [event.target.name]: event.target.value }))

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">{editId ? 'Edit Entry' : 'Add Entry'}</h2>
      <form className="grid grid-cols-1 gap-3 md:grid-cols-2" onSubmit={onSubmit}>
        {[
          ['subject', 'Subject'], ['teacher', 'Teacher'], ['classGroup', 'Class/Group'], ['room', 'Room'], ['day', 'Day'], ['startTime', 'Start Time'], ['endTime', 'End Time']
        ].map(([name, label]) => (
          <label key={name} className="text-sm text-slate-600 dark:text-slate-300">{label}
            <input type={name.includes('Time') ? 'time' : 'text'} name={name} value={draft[name]} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
          </label>
        ))}
        <label className="md:col-span-2 text-sm text-slate-600 dark:text-slate-300">Notes
          <textarea name="notes" value={draft.notes} onChange={handleChange} className="mt-1 h-20 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100" />
        </label>
        {error && <p className="md:col-span-2 rounded-md bg-rose-50 p-2 text-sm text-rose-700">{error}</p>}
        <div className="md:col-span-2 flex gap-2">
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-white">{editId ? 'Update Entry' : 'Add Entry'}</button>
          <button type="button" className="rounded-lg bg-slate-200 px-4 py-2" onClick={() => setDraft(EMPTY_ENTRY)}>Reset Form</button>
        </div>
      </form>
    </section>
  )
}
