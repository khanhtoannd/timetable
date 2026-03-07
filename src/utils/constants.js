export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const SUBJECT_COLORS = {
  Mathematics: 'bg-blue-100 border-blue-300 text-blue-900',
  Physics: 'bg-purple-100 border-purple-300 text-purple-900',
  Chemistry: 'bg-emerald-100 border-emerald-300 text-emerald-900',
  English: 'bg-amber-100 border-amber-300 text-amber-900',
  History: 'bg-rose-100 border-rose-300 text-rose-900',
  Biology: 'bg-cyan-100 border-cyan-300 text-cyan-900',
  default: 'bg-slate-100 border-slate-300 text-slate-900'
}

export const SAMPLE_ENTRIES = [
  { id: crypto.randomUUID(), subject: 'Mathematics', teacher: 'Dr. Patel', classGroup: 'Class 10A', room: 'R101', day: 'Monday', startTime: '09:00', endTime: '10:00', notes: 'Algebra foundations' },
  { id: crypto.randomUUID(), subject: 'Physics', teacher: 'Prof. Green', classGroup: 'Class 10A', room: 'Lab 2', day: 'Monday', startTime: '10:15', endTime: '11:15', notes: 'Motion lab' },
  { id: crypto.randomUUID(), subject: 'English', teacher: 'Ms. Rivera', classGroup: 'Class 10B', room: 'R202', day: 'Tuesday', startTime: '09:00', endTime: '10:00', notes: 'Essay writing' },
  { id: crypto.randomUUID(), subject: 'Chemistry', teacher: 'Dr. Huang', classGroup: 'Class 11A', room: 'Lab 1', day: 'Wednesday', startTime: '11:30', endTime: '12:30', notes: 'Acids and bases' },
  { id: crypto.randomUUID(), subject: 'History', teacher: 'Mr. Collins', classGroup: 'Class 11B', room: 'R108', day: 'Thursday', startTime: '13:30', endTime: '14:30', notes: 'World War II' },
  { id: crypto.randomUUID(), subject: 'Biology', teacher: 'Dr. Singh', classGroup: 'Class 12A', room: 'Lab 3', day: 'Friday', startTime: '10:15', endTime: '11:15', notes: 'Cell structures' }
]

export const EMPTY_ENTRY = {
  subject: '',
  teacher: '',
  classGroup: '',
  room: '',
  day: 'Monday',
  startTime: '',
  endTime: '',
  notes: ''
}
