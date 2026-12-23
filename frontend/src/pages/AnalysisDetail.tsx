import { ArrowLeft } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { Results } from '../components/Results'
import { Card, PageHeader } from '../components/ui'
import { getAnalysis, type Analysis } from '../lib/api'

export function AnalysisDetail() {
  const { id = '' } = useParams()
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getAnalysis(id)
      .then(setAnalysis)
      .catch((caught: Error) => setError(caught.message))
  }, [id])

  return (
    <>
      <Link to="/history" className="mb-4 inline-flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-900">
        <ArrowLeft className="size-4" />
        History
      </Link>
      <PageHeader title={analysis?.filename ?? 'Analysis'} description={analysis ? `Plan width ${analysis.width_ft} ft · ${new Date(analysis.created_at).toLocaleString()}` : error ? 'Could not load this analysis.' : 'Loading…'} />
      {error ? <p className="text-sm text-red-600">{error}</p> : <Card title="Results">{analysis && <Results analysis={analysis} />}</Card>}
    </>
  )
}
