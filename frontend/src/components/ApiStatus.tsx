import { useEffect, useState } from 'react'
import { getHealth } from '../lib/api'

type Status = 'checking' | 'online' | 'offline'

const states: Record<Status, { dot: string; label: string }> = {
  checking: { dot: 'bg-stone-300', label: 'Checking API' },
  online: { dot: 'bg-emerald-500', label: 'API online' },
  offline: { dot: 'bg-red-500', label: 'API offline' },
}

export function ApiStatus() {
  const [status, setStatus] = useState<Status>('checking')
  useEffect(() => {
    const check = () => getHealth().then(() => setStatus('online'), () => setStatus('offline'))
    check()
    const id = setInterval(check, 10_000)
    return () => clearInterval(id)
  }, [])
  const { dot, label } = states[status]
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-medium text-stone-600">
      <span className={`size-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
