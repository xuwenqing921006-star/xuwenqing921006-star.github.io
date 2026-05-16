import { Link } from 'react-router-dom'

export function HomePage() {
  return (
    <main className="relative mx-auto flex w-full max-w-[1200px] flex-grow flex-col justify-center px-margin-mobile py-20 md:px-margin-desktop">
      <div className="tape-strip-home absolute right-10 top-10 z-0 h-8 w-32 rotate-[15deg]" />
      <div className="tape-strip-home absolute bottom-20 left-4 z-0 h-6 w-24 rotate-[-10deg]" />

      <section className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center gap-12 text-center">
        <div className="relative w-full">
          <svg
            className="absolute left-[10%] top-4 -z-10 h-8 w-16 rotate-[-5deg] text-outline-variant md:left-[20%] md:top-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 100 20"
            aria-hidden
          >
            <path d="M0,10 Q50,0 100,10" strokeDasharray="4 4" />
          </svg>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg flex flex-col flex-wrap items-center justify-center gap-4 leading-tight text-primary md:flex-row">
            <span className="-rotate-2 inline-block">A</span>
            <span className="relative inline-block">
              <span className="absolute inset-0 z-[-1] -translate-x-1 translate-y-1 rotate-[1deg] border-2 border-dashed border-primary bg-surface-container" />
              <span className="relative z-10 px-2 py-1 text-primary">Product</span>
            </span>
            <span className="inline-block rotate-[2deg] text-secondary">Manager</span>
          </h1>
          <p className="font-body-md text-body-md md:font-body-lg md:text-body-lg mx-auto mt-6 max-w-xl -rotate-1 text-on-surface-variant">
            Turning messy ideas into shipped products. Focused on intuitive flows, sharp discovery, and
            honest iteration with users.
          </p>
        </div>

        <div className="group relative mt-8 inline-block">
          <svg
            className="absolute -left-20 -top-16 h-24 w-24 rotate-[15deg] text-secondary transition-transform duration-300 group-hover:rotate-[20deg] md:block"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <path d="M20,80 Q30,40 70,30 T85,35" strokeDasharray="4 4" />
            <polyline points="75,20 85,35 70,45" />
          </svg>
          <Link
            to="/contact"
            className="font-label-md text-label-md inline-block rotate-[-2deg] bg-surface-container-lowest py-4 px-8 text-primary ink-border shadow-hard transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:rotate-0 hover:bg-secondary hover:text-white hover:shadow-hard-sm"
          >
            Contact Me
          </Link>
        </div>
      </section>

      <section className="relative z-10 mt-32 grid w-full grid-cols-1 gap-gutter pb-20 md:grid-cols-12">
        <div className="group relative rotate-[1deg] bg-surface-container-lowest p-6 ink-border hard-shadow transition-transform duration-200 hover:rotate-0 md:col-span-7">
          <div className="ink-border absolute -right-3 -top-3 z-10 flex h-8 w-8 rotate-12 items-center justify-center bg-surface-container">
            <span className="material-symbols-outlined text-[16px] text-primary">push_pin</span>
          </div>
          <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-outline-variant pb-4">
            <h2 className="font-headline-sm text-headline-sm text-primary">Latest Work</h2>
            <span className="font-label-md text-label-md rounded border border-dashed border-outline-variant bg-surface px-2 py-1 text-on-surface-variant">
              2026
            </span>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Shipped an end-to-end onboarding journey that lifted early retention by double digits —
            more raw testing loops, fewer polished dead ends.
          </p>
        </div>

        <div className="bg-surface-container ink-border hard-shadow relative z-20 mt-8 ml-0 rotate-[-2deg] p-6 transition-transform duration-200 hover:rotate-0 md:col-span-5 md:ml-stack-overlap md:mt-0">
          <h2 className="font-headline-sm text-headline-sm mb-4 text-secondary">Currently</h2>
          <ul className="font-body-md text-body-md space-y-3 text-on-surface">
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined mt-0.5 text-secondary">check_box</span>
              Prototyping tactile, imperfect UI patterns
            </li>
            <li className="flex items-start gap-2">
              <span className="material-symbols-outlined mt-0.5 text-secondary">check_box</span>
              Re-reading classics on human-centered design
            </li>
          </ul>
        </div>
      </section>
    </main>
  )
}
