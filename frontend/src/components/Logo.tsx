export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
        <rect width="32" height="32" rx="7" className="fill-stone-900" />
        <g fill="none" strokeWidth="2" strokeLinecap="square" className="stroke-stone-50">
          <rect x="8" y="8" width="16" height="16" />
          <path d="M16 8v9M16 21v3M8 17h5" />
        </g>
      </svg>
      <span className="text-[15px] font-semibold tracking-tight">PlanSight</span>
    </span>
  )
}
