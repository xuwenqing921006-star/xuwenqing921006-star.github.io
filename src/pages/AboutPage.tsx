import { Link } from 'react-router-dom'

export function AboutPage() {
  return (
    <main className="font-body-md text-body-md text-on-surface hand-drawn-bg relative mx-auto flex w-full max-w-[1200px] flex-grow flex-col gap-12 px-margin-mobile py-12 md:px-margin-desktop">
      <svg
        className="absolute left-4 top-4 -z-10 hidden h-24 w-24 text-outline-variant opacity-50 md:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 100 100"
        aria-hidden
      >
        <path d="M10,50 Q30,10 50,50 T90,50" />
        <path d="M20,60 Q40,20 60,60 T100,60" />
      </svg>

      <section className="relative mb-8 flex flex-col items-center justify-center">
        <h1 className="relative z-10 -rotate-2 font-handwritten text-[64px] font-bold leading-none text-primary md:text-[96px]">
          About Me
        </h1>
        <div className="tape-strip -left-4 top-0" />
        <div className="tape-strip -bottom-2 -right-4" style={{ transform: 'rotate(45deg)' }} />
        <svg
          className="absolute -bottom-2 h-6 w-48 text-secondary"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="4"
          viewBox="0 0 200 20"
          aria-hidden
        >
          <path d="M5,10 Q50,20 100,10 T195,10" />
        </svg>
      </section>

      <div className="grid grid-cols-1 items-start gap-gutter md:grid-cols-12">
        <div className="group relative col-span-1 wobbly-border hard-shadow -rotate-1 bg-surface-container-lowest p-8 transition-transform duration-300 hover:rotate-0 md:col-span-7">
          <div className="tape-strip -right-3 -top-3" />
          <div className="mb-4 flex items-center gap-2 pb-2 wobbly-divider">
            <span
              className="material-symbols-outlined text-3xl text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              edit_note
            </span>
            <h2 className="font-headline-md text-headline-md text-primary">The Story</h2>
          </div>
          <div className="font-handwritten space-y-4 text-2xl leading-relaxed text-on-surface-variant">
            <p>
              I’m a product manager who likes problems that arrive messy and leave slightly less messy.
              Discovery, prioritization, and calm execution are my usual toolkit — sketch first, debate
              with data second.
            </p>
            <p>
              Most days you’ll find me translating fuzzy goals into crisp bets: framing hypotheses,
              tightening scopes, and pairing with design and engineering until the thing actually ships.
            </p>
            <p>
              Outside of roadmap rituals, I chase weird UI experiments and notebooks full of half-finished
              diagrams — authentic imperfection included.
            </p>
          </div>
          <div className="font-label-md text-label-md wobbly-border hard-shadow absolute -bottom-6 -left-6 z-20 rotate-6 bg-secondary px-4 py-2 text-on-secondary">
            Always exploring!
          </div>
        </div>

        <div className="col-span-1 flex flex-col gap-8 md:col-span-5 md:-mt-12">
          <div className="group bg-post-it wobbly-border hard-shadow relative rotate-2 p-6 transition-transform duration-300 hover:rotate-0">
            <div className="hard-shadow absolute right-2 top-2 h-4 w-4 rounded-full bg-secondary shadow-[#1d1c17]" />
            <div className="absolute right-3 top-3 h-1 w-1 rounded-full bg-white opacity-50" />
            <h3 className="font-headline-sm text-headline-sm mb-4 pb-2 text-primary wobbly-divider">Experience</h3>
            <ul className="font-body-md text-body-md space-y-4">
              <li className="flex flex-col">
                <span className="font-bold text-primary">Senior Product Manager · Growth</span>
                <span className="text-sm text-on-surface-variant">2023 — Present</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-primary">Product Manager · Platform</span>
                <span className="text-sm text-on-surface-variant">2020 — 2023</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-primary">Associate PM · Consumer</span>
                <span className="text-sm text-on-surface-variant">2017 — 2020</span>
              </li>
            </ul>
          </div>

          <div className="group bg-surface-bright wobbly-border relative -rotate-2 border-dashed p-6 transition-transform duration-300 hover:rotate-0">
            <div className="tape-strip -bottom-3 -left-3" style={{ transform: 'rotate(45deg)' }} />
            <h3 className="font-headline-sm text-headline-sm mb-4 flex items-center gap-2 pb-2 text-primary wobbly-divider">
              <span className="material-symbols-outlined text-2xl text-secondary">palette</span>
              Toolkit
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Figma', 'SQL', 'Amplitude', 'Notion', 'Cursor', 'Coffee'].map((tag) => (
                <span
                  key={tag}
                  className="font-label-md text-label-md cursor-crosshair rounded-full border-2 border-primary px-3 py-1 transition-colors hover:border-secondary hover:bg-secondary hover:text-white"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="relative mt-12 flex justify-center">
        <svg
          className="absolute -left-12 -top-8 hidden h-20 w-20 rotate-[15deg] text-secondary md:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 100 100"
          aria-hidden
        >
          <path d="M10,10 Q50,50 90,90" />
          <path d="M70,90 L90,90 L90,70" />
        </svg>
        <Link
          to="/contact"
          className="font-label-md text-label-md hard-shadow-hover flex items-center gap-2 bg-transparent px-8 py-4 text-primary wobbly-border hard-shadow transition-all hover:bg-secondary hover:text-on-secondary"
        >
          <span className="material-symbols-outlined">waving_hand</span>
          Let&apos;s chat!
        </Link>
      </section>
    </main>
  )
}
