import { useState, type FormEvent } from 'react'
import { FileDrop } from '../components/FileDrop'
import { Results } from '../components/Results'
import { Card, PageHeader, buttonClass } from '../components/ui'
import { createAnalysis, type Analysis } from '../lib/api'

export function Analyze() {
  const [file, setFile] = useState<File | null>(null)
  const [widthFt, setWidthFt] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const width = Number(widthFt)
  const ready = file !== null && width > 0

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!ready) return
    setSubmitting(true)
    setError('')
    try {
      setAnalysis(await createAnalysis(file, width))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Something went wrong.')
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
          <Results analysis={analysis} />
        </Card>
      </div>
    </>
  )
}
