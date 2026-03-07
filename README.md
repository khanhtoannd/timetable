# Timetable to Excel, LaTeX, and PDF Generator

Modern React + Tailwind dashboard for creating and exporting weekly timetables.

## Features
- Create/edit/delete timetable entries with validation
- Weekly responsive timetable grid with drag-and-drop relocation
- Filter by subject, teacher, class, and room + quick views
- Conflict checker for teacher/room/class overlaps
- Import CSV/Excel via SheetJS
- Export professional multi-sheet Excel workbook
- Dynamic LaTeX generation (table-only or full document)
- PDF generation from LaTeX via backend compiler endpoint
- Save/load/reset project using localStorage
- Demo data preloaded for first launch
- Dark mode toggle

## Run
```bash
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:8787

> PDF compilation requires `pdflatex` installed in runtime environment.
