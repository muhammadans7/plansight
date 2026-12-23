import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export const buttonClass =
  'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brick-600 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-brick-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick-600 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:shadow-none'

export function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-8">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-1 text-sm text-stone-500">{description}</p>
    </div>
  )
}

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-stone-200 bg-white shadow-xs">
      <h2 className="border-b border-stone-200 px-5 py-3 text-sm font-medium text-stone-700">{title}</h2>
      <div className="p-5">{children}</div>
    </section>
  )
}

export function EmptyState({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-stone-300 px-6 py-14 text-center">
      <span className="flex size-10 items-center justify-center rounded-lg bg-stone-100 text-stone-500">
        <Icon className="size-5" strokeWidth={1.75} />
      </span>
      <p className="mt-4 text-sm font-medium">{title}</p>
      <p className="mt-1 max-w-xs text-sm text-stone-500">{text}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}

export function Stat({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="rounded-lg border border-stone-200 px-4 py-3">
      <p className="text-xs font-medium text-stone-500">{label}</p>
      <p className="mt-1 text-xl font-semibold tabular-nums">
        {value}
        {unit && <span className="ml-1 text-sm font-normal text-stone-400">{unit}</span>}
      </p>
    </div>
  )
}
