import { DAYS, SUBJECT_COLORS } from '../utils/constants'

const HOURS = Array.from({ length: 12 }, (_, i) => `${String(i + 8).padStart(2, '0')}:00`)

export function TimetableGrid({ entries, onEdit, onDelete, onMove }) {
  const lookup = (day, hour) => entries.filter((entry) => entry.day === day && entry.startTime.startsWith(hour.slice(0, 2)))

  return (
    <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-white">Weekly Timetable Grid</h2>
      <div className="overflow-auto">
        <table className="w-full min-w-[900px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="border p-2">Time</th>
              {DAYS.map((day) => <th key={day} className="border p-2">{day}</th>)}
            </tr>
          </thead>
          <tbody>
            {HOURS.map((hour) => (
              <tr key={hour}>
                <td className="border p-2 font-medium">{hour}</td>
                {DAYS.map((day) => (
                  <td key={`${day}-${hour}`} className="border p-1 align-top">
                    <div className="space-y-1">
                      {lookup(day, hour).map((entry) => (
                        <article
                          draggable
                          onDragStart={(event) => event.dataTransfer.setData('entry-id', entry.id)}
                          onDragOver={(event) => event.preventDefault()}
                          onDrop={(event) => {
                            event.preventDefault()
                            const sourceId = event.dataTransfer.getData('entry-id')
                            onMove(sourceId, day, hour)
                          }}
                          key={entry.id}
                          className={`rounded-lg border p-2 ${SUBJECT_COLORS[entry.subject] || SUBJECT_COLORS.default}`}
                        >
                          <p className="font-semibold">{entry.subject}</p>
                          <p>{entry.teacher} · {entry.room}</p>
                          <p>{entry.classGroup}</p>
                          <div className="mt-1 flex gap-2 text-xs">
                            <button onClick={() => onEdit(entry)} className="rounded bg-white/70 px-2 py-0.5">Edit</button>
                            <button onClick={() => onDelete(entry.id)} className="rounded bg-white/70 px-2 py-0.5">Delete</button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
