type Project = {
  title: string
  subtitle: string
  tags: string[]
  rotate: string
  mt?: string
  tapeClass: string
  cardBg: string
  placeholder: 'grid' | 'circles' | 'gradient' | 'wireframe'
}

const PROJECTS: Project[] = [
  {
    title: 'Editorial Redesign',
    subtitle: 'Typography & grid systems',
    tags: ['Web', 'Print'],
    rotate: '-rotate-2',
    tapeClass:
      'absolute -top-3 left-1/2 z-20 h-6 w-16 -translate-x-1/2 rotate-3 border border-outline-variant/50 bg-surface-variant/90',
    cardBg: 'bg-surface-container-lowest',
    placeholder: 'grid',
  },
  {
    title: 'Brand Identity',
    subtitle: 'Visual language for startup',
    tags: ['Brand'],
    rotate: 'rotate-1',
    mt: 'mt-8 md:mt-0',
    tapeClass:
      'absolute -top-2 right-4 z-20 h-6 w-12 -rotate-6 border border-outline-variant/50 bg-surface-variant/90',
    cardBg: 'bg-surface-bright',
    placeholder: 'circles',
  },
  {
    title: 'Mobile App UX',
    subtitle: 'Interaction design',
    tags: ['App', 'UX'],
    rotate: '-rotate-1',
    tapeClass:
      'absolute -top-4 left-4 z-20 h-5 w-14 rotate-12 border border-outline-variant/50 bg-surface-variant/90',
    cardBg: 'bg-surface-container-lowest',
    placeholder: 'gradient',
  },
  {
    title: 'Data Dashboard',
    subtitle: 'Complex information architecture',
    tags: ['UI'],
    rotate: 'rotate-2',
    mt: 'md:-mt-8',
    tapeClass:
      'absolute -bottom-2 right-1/2 z-20 h-6 w-20 translate-x-1/2 -rotate-2 border border-outline-variant/50 bg-surface-variant/90',
    cardBg: 'bg-surface-bright',
    placeholder: 'wireframe',
  },
]

function Placeholder({ variant }: { variant: Project['placeholder'] }) {
  if (variant === 'grid') {
    return (
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden border-[3px] border-primary bg-gradient-to-tr from-surface-container-high to-surface-bright">
        <span
          className="material-symbols-outlined absolute right-2 top-2 z-10 text-secondary"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          push_pin
        </span>
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_45%,#c4c7c7_49%,#c4c7c7_51%,transparent_55%)] bg-[length:10px_10px] opacity-20" />
      </div>
    )
  }
  if (variant === 'circles') {
    return (
      <div className="relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-[3px] border-primary bg-surface-container">
        <div className="absolute -left-4 -top-4 h-16 w-16 rounded-full border-[3px] border-primary" />
        <div className="absolute bottom-4 right-4 h-24 w-24 rounded-full border-[3px] border-primary bg-tertiary-fixed-dim/20" />
      </div>
    )
  }
  if (variant === 'gradient') {
    return (
      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden border-[3px] border-primary bg-gradient-to-b from-error-container to-surface-container-low">
        <span className="material-symbols-outlined absolute bottom-2 left-2 z-10 text-4xl text-primary opacity-50">
          draw
        </span>
      </div>
    )
  }
  return (
    <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden border-[3px] border-primary bg-[radial-gradient(ellipse_at_center,_#d6e3ff_0%,_#f2ede5_100%)]">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-1/2 w-1/2 -rotate-6 border-[4px] border-primary" />
      </div>
    </div>
  )
}

export function WorksPage() {
  return (
    <main className="font-body-md text-body-md mx-auto w-full max-w-[1200px] flex-grow overflow-x-hidden px-margin-mobile py-12 md:px-margin-desktop md:py-20">
      <div className="relative mb-16 flex items-end justify-between md:mb-24">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg relative z-10 max-w-2xl text-primary">
          Selected Works. <br />
          <span className="text-secondary">Rough around the edges.</span>
        </h1>
        <div className="absolute right-0 top-0 -z-10 hidden h-32 w-32 opacity-20 md:block bg-[radial-gradient(circle_at_center,_#181919_2px,_transparent_2px)] [background-size:12px_12px]" />
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-gutter lg:grid-cols-3">
        {PROJECTS.map((p) => (
          <div
            key={p.title}
            className={`group relative block transition-transform duration-300 hover:rotate-0 ${p.rotate} ${p.mt ?? ''}`}
          >
            <div className="bg-primary-container rounded-rough absolute inset-0 translate-x-[4px] translate-y-[4px]" />
            <article
              className={`rounded-rough relative flex h-full flex-col border-[3px] border-primary p-4 ${p.cardBg}`}
            >
              <div className={p.tapeClass} />
              <Placeholder variant={p.placeholder} />
              <div className="flex flex-grow flex-col justify-between border-t-2 border-dashed border-outline-variant pt-4">
                <div>
                  <h2 className="font-headline-sm text-headline-sm mb-2 text-primary">{p.title}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">{p.subtitle}</p>
                </div>
                <div className="mt-4 flex gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-label-md text-label-md border-2 border-primary px-2 py-1 text-primary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </main>
  )
}
