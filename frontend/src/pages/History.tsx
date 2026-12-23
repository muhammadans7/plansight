import { History as HistoryIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Card, EmptyState, PageHeader, buttonClass } from '../components/ui'
import { listAnalyses, type Analysis } from '../lib/api'

export function History() {
  const [analyses, setAnalyses] = useState<Analysis[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    listAnalyses()
      .then(setAnalyses)
      .catch((caught: Error) => setError(caught.message))
  }, [])

  return (
    <>
      <PageHeader title="History" description="Every floor plan you have analyzed, newest first." />
      <Card title="Analyses">
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!error && analyses === null && <p className="text-sm text-stone-500">Loading…</p>}
        {analyses?.length === 0 && (
          <EmptyState icon={HistoryIcon} title="No analyses yet" text="Analyzed plans will be listed here so you can reopen their results.">
            <Link to="/" className={buttonClass}>
              Analyze a plan
            </Link>
          </EmptyState>
        )}
        {analyses && analyses.length > 0 && (
          <ul className="divide-y divide-stone-100">
            {analyses.map((analysis) => (
              <li key={analysis.id}>
                <Link to={`/analyses/${analysis.id}`} className="flex items-center gap-4 rounded-md px-2 py-3 hover:bg-stone-50">
                  <img src={analysis.image_url} alt="" className="size-12 rounded border border-stone-200 bg-white object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{analysis.filename}</p>
                    <p className="text-xs text-stone-500">{new Date(analysis.created_at).toLocaleString()}</p>
                  </div>
                  <p className="text-sm tabular-nums text-stone-600">
                    {analysis.results ? `${analysis.results.rooms.length} rooms · ${analysis.results.total_sqft.toLocaleString()} sq ft` : analysis.status}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  )
}
