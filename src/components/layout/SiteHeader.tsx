import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/works', label: 'Works' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const

function navClass(isActive: boolean) {
  const base =
    'font-headline-sm text-headline-sm lg:font-label-md lg:text-label-md transition-all duration-200'
  if (isActive) {
    return `${base} text-secondary border-b-2 border-dashed border-secondary -rotate-1`
  }
  return `${base} text-on-surface hover:text-secondary hover:-rotate-1`
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="relative z-50 w-full border-b-2 border-dashed border-outline-variant bg-background py-6">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-margin-mobile md:px-margin-desktop">
        <NavLink
          to="/"
          className="font-headline-md text-headline-md font-bold text-primary hover:-rotate-2 transition-transform duration-200"
          onClick={() => setOpen(false)}
        >
          XU
        </NavLink>

        <nav className="hidden items-center gap-gutter md:flex">
          {NAV.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => navClass(isActive)}>
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="flex flex-col gap-1 p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="block h-0.5 w-6 bg-primary" />
          <span className="block h-0.5 w-6 translate-x-1 bg-primary" />
          <span className="block h-0.5 w-6 bg-primary" />
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t-2 border-dashed border-outline-variant bg-background px-margin-mobile py-4 md:hidden"
        >
          <nav className="flex flex-col gap-3">
            {NAV.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) => navClass(isActive)}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
