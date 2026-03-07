import cors from 'cors'
import express from 'express'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)
const app = express()

app.use(cors())
app.use(express.json({ limit: '2mb' }))

app.post('/api/compile-latex', async (req, res) => {
  const { latex } = req.body
  if (!latex) {
    return res.status(400).json({ error: 'LaTeX content is required.' })
  }

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'latex-'))
  const texPath = path.join(tempDir, 'timetable.tex')

  try {
    await fs.writeFile(texPath, latex, 'utf8')
    await execFileAsync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', '-output-directory', tempDir, texPath])
    const pdf = await fs.readFile(path.join(tempDir, 'timetable.pdf'))
    return res.json({ pdfBase64: pdf.toString('base64') })
  } catch (error) {
    const logPath = path.join(tempDir, 'timetable.log')
    let detail = error.message
    try {
      detail = (await fs.readFile(logPath, 'utf8')).slice(-2500)
    } catch {
      detail = `${error.message}. Install pdflatex/xelatex/lualatex on the server.`
    }
    return res.status(500).json({ error: detail })
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true })
  }
})

app.listen(8787, () => {
  console.log('LaTeX PDF backend running on http://localhost:8787')
})
