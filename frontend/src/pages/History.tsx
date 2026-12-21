import { History as HistoryIcon } from 'lucide-react'
import { Link } from 'react-router'
import { Card, EmptyState, PageHeader, buttonClass } from '../components/ui'

export function History() {
  return (
    <>
      <PageHeader title="History" description="Every floor plan you have analyzed, newest first." />
      <Card title="Analyses">
        <EmptyState icon={HistoryIcon} title="No analyses yet" text="Analyzed plans will be listed here so you can reopen their results.">
          <Link to="/" className={buttonClass}>
            Analyze a plan
          </Link>
        </EmptyState>
      </Card>
    </>
  )
}
