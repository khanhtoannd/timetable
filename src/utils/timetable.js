import * as XLSX from 'xlsx'
import { DAYS } from './constants'

const toMinutes = (time) => {
  const [hour, min] = time.split(':').map(Number)
  return hour * 60 + min
}

const overlaps = (a, b) => a.start < b.end && b.start < a.end

export const validateEntry = (entry) => {
  const required = ['subject', 'teacher', 'classGroup', 'room', 'day', 'startTime', 'endTime']
  for (const field of required) {
    if (!entry[field]?.trim?.() && typeof entry[field] === 'string') {
      return `${field} is required`
    }
    if (!entry[field] && typeof entry[field] !== 'string') {
      return `${field} is required`
    }
  }
  if (toMinutes(entry.endTime) <= toMinutes(entry.startTime)) {
    return 'End time must be after start time'
  }
  return null
}

export const detectConflicts = (entries) => {
  const conflicts = []
  const normalized = entries.map((item) => ({ ...item, start: toMinutes(item.startTime), end: toMinutes(item.endTime) }))

  for (let i = 0; i < normalized.length; i += 1) {
    for (let j = i + 1; j < normalized.length; j += 1) {
      const a = normalized[i]
      const b = normalized[j]
      if (a.day !== b.day || !overlaps(a, b)) continue
      const details = `${a.day} ${a.startTime}-${a.endTime} vs ${b.startTime}-${b.endTime}`
      if (a.teacher === b.teacher) conflicts.push({ type: 'Teacher', message: `${a.teacher} has overlapping sessions (${details}).` })
      if (a.room === b.room) conflicts.push({ type: 'Room', message: `${a.room} is double-booked (${details}).` })
      if (a.classGroup === b.classGroup) conflicts.push({ type: 'Class', message: `${a.classGroup} has overlapping sessions (${details}).` })
    }
  }

  return conflicts
}

export const applyFilters = (entries, filters) => entries.filter((entry) => (
  (!filters.subject || entry.subject === filters.subject)
  && (!filters.teacher || entry.teacher === filters.teacher)
  && (!filters.classGroup || entry.classGroup === filters.classGroup)
  && (!filters.room || entry.room === filters.room)
))

const entriesToRows = (entries) => entries.map((entry) => ({
  Subject: entry.subject,
  Teacher: entry.teacher,
  Class: entry.classGroup,
  Room: entry.room,
  Day: entry.day,
  'Start Time': entry.startTime,
  'End Time': entry.endTime,
  Notes: entry.notes || ''
}))

const sheetFromEntries = (entries, label) => {
  const ws = XLSX.utils.json_to_sheet(entriesToRows(entries))
  ws['!cols'] = [
    { wch: 20 }, { wch: 18 }, { wch: 18 }, { wch: 10 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 30 }
  ]
  return { name: label.slice(0, 31), ws }
}

export const exportToExcel = (entries) => {
  const wb = XLSX.utils.book_new()
  const classes = [...new Set(entries.map((entry) => entry.classGroup))]
  const teachers = [...new Set(entries.map((entry) => entry.teacher))]
  const rooms = [...new Set(entries.map((entry) => entry.room))]

  const sheets = [
    sheetFromEntries(entries, 'Master Timetable'),
    ...classes.map((value) => sheetFromEntries(entries.filter((entry) => entry.classGroup === value), `Class-${value}`)),
    ...teachers.map((value) => sheetFromEntries(entries.filter((entry) => entry.teacher === value), `Teacher-${value}`)),
    ...rooms.map((value) => sheetFromEntries(entries.filter((entry) => entry.room === value), `Room-${value}`))
  ]

  sheets.forEach(({ name, ws }) => XLSX.utils.book_append_sheet(wb, ws, name))
  XLSX.writeFile(wb, 'timetable.xlsx')
}

export const parseImportFile = async (file) => {
  const data = await file.arrayBuffer()
  const wb = XLSX.read(data)
  const firstSheet = wb.Sheets[wb.SheetNames[0]]
  const rows = XLSX.utils.sheet_to_json(firstSheet)

  return rows.map((row) => ({
    id: crypto.randomUUID(),
    subject: String(row.Subject || '').trim(),
    teacher: String(row.Teacher || '').trim(),
    classGroup: String(row.Class || row.ClassGroup || '').trim(),
    room: String(row.Room || '').trim(),
    day: String(row.Day || '').trim(),
    startTime: String(row['Start Time'] || row.StartTime || '').trim(),
    endTime: String(row['End Time'] || row.EndTime || '').trim(),
    notes: String(row.Notes || '').trim()
  }))
}

const latexRow = (value) => String(value).replace(/&/g, '\\&')

export const buildLatex = (entries, mode = 'document') => {
  const header = ['Day', 'Start', 'End', 'Subject', 'Teacher', 'Class', 'Room', 'Notes']
  const body = entries
    .sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.startTime.localeCompare(b.startTime))
    .map((entry) => `${[entry.day, entry.startTime, entry.endTime, entry.subject, entry.teacher, entry.classGroup, entry.room, entry.notes || '-'].map(latexRow).join(' & ')} \\\\ \hline`)
    .join('\n')

  const table = `\\begin{longtable}{|l|l|l|l|l|l|l|p{3cm}|}\n\\hline\n${header.join(' & ')} \\\\ \hline\n${body}\n\\end{longtable}`

  if (mode === 'table') return table

  return `\\documentclass{article}\n\\usepackage[margin=0.7in]{geometry}\n\\usepackage{longtable}\n\\begin{document}\n\\section*{Timetable Export}\n${table}\n\\end{document}`
}
