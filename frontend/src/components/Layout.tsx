import { NavLink, Outlet } from 'react-router'
import { ApiStatus } from './ApiStatus'
import { Logo } from './Logo'

const links = [
  { to: '/', label: 'Analyze' },
  { to: '/history', label: 'History' },
]

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${isActive ? 'bg-stone-100 text-stone-900' : 'text-stone-500 hover:text-stone-900'}`

export function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-8 px-6">
          <NavLink to="/">
            <Logo />
          </NavLink>
          <nav className="flex gap-1">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end className={linkClass}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto">
            <ApiStatus />
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <Outlet />
      </main>
      <footer className="border-t border-stone-200">
        <p className="mx-auto max-w-6xl px-6 py-4 text-xs text-stone-400">PlanSight · floor plan analysis from CAD drawings</p>
      </footer>
    </div>
  )
}
