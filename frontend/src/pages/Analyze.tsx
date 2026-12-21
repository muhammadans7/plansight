import { LayoutGrid } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { FileDrop } from '../components/FileDrop'
import { Card, EmptyState, PageHeader, Stat, buttonClass } from '../components/ui'
import { createAnalysis } from '../lib/api'

export function Analyze() {
  const [file, setFile] = useState<File | null>(null)
  const [widthFt, setWidthFt] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const width = Number(widthFt)
  const ready = file !== null && width > 0

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!ready) return
    setSubmitting(true)
    setError('')
    try {
      await createAnalysis(file, width)
    } catch {
      setError('The analysis service is not available yet.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <PageHeader title="Analyze a floor plan" description="Upload a CAD drawing to find walls, rooms, doors and windows, and measure every room." />
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_3fr]">
        <Card title="Plan">
          <form onSubmit={submit} className="space-y-5">
            <FileDrop file={file} onChange={setFile} />
            <label className="block">
              <span className="text-sm font-medium">Plan width</span>
              <span className="mt-1.5 flex h-10 items-center rounded-lg border border-stone-300 bg-white focus-within:border-brick-600 focus-within:ring-3 focus-within:ring-brick-100">
                <input
                  type="number"
                  min="1"
                  step="any"
                  inputMode="decimal"
                  placeholder="25"
                  value={widthFt}
                  onChange={(event) => setWidthFt(event.target.value)}
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-sm tabular-nums outline-hidden"
                />
                <span className="px-3 text-sm text-stone-400">ft</span>
              </span>
              <span className="mt-1.5 block text-xs text-stone-500">Real width of the drawing, used to turn pixels into square feet.</span>
            </label>
            <button type="submit" disabled={!ready || submitting} className={`${buttonClass} w-full`}>
              {submitting ? 'Analyzing…' : 'Analyze plan'}
            </button>
            {error && <p className="text-sm text-red-600">{error}</p>}
          </form>
        </Card>
        <Card title="Results">
          <div className="grid grid-cols-3 gap-3">
            <Stat label="Rooms" value="—" />
            <Stat label="Total area" value="—" unit="sq ft" />
            <Stat label="Total area" value="—" unit="marla" />
          </div>
          <div className="mt-5">
            <EmptyState icon={LayoutGrid} title="No plan analyzed yet" text="Segmented walls, rooms and a room-by-room area table will appear here." />
          </div>
        </Card>
      </div>
    </>
  )
}
