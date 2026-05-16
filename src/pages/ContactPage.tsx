const CHANNELS = [
  {
    title: 'WeChat',
    subtitle: 'Scan or search ID',
    icon: 'forum' as const,
    href: '#',
  },
  {
    title: 'GitHub',
    subtitle: 'Check out my repos',
    icon: 'terminal' as const,
    href: 'https://github.com',
  },
  {
    title: 'Xiaohongshu',
    subtitle: 'Design snippets & thoughts',
    icon: 'loyalty' as const,
    href: '#',
    iconFill: true,
  },
]

export function ContactPage() {
  return (
    <main className="font-body-md text-body-md mx-auto w-full max-w-[1200px] flex-grow px-margin-mobile py-12 md:px-margin-desktop md:py-24">
      <div className="grid grid-cols-1 items-center gap-gutter lg:grid-cols-12 lg:gap-16">
        <div className="relative flex flex-col items-center justify-center pt-8 lg:col-span-5">
          <svg
            className="absolute -right-8 -top-4 hidden h-24 w-24 stroke-current text-secondary md:block"
            fill="none"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <path
              d="M10 90 Q 40 10, 90 20 M 70 10 L 90 20 L 80 40"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
          </svg>
          <div className="group relative">
            <div className="tape-strip-contact absolute -left-6 -top-4 z-20 h-6 w-16 -rotate-12" />
            <div className="tape-strip-contact absolute -bottom-4 -right-4 z-20 h-6 w-12 rotate-[15deg]" />
            <div className="relative z-10 flex h-64 w-64 -rotate-2 items-center justify-center border-[3px] border-dashed border-primary bg-surface-container-highest shadow-hard transition-transform duration-300 group-hover:rotate-0 md:h-80 md:w-80">
              <div className="p-6 text-center">
                <span className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg block text-primary opacity-20">
                  XU
                </span>
                <span className="font-label-md text-label-md mt-2 block uppercase tracking-widest text-primary opacity-50">
                  Avatar Placeholder
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7">
          <div className="relative z-10 mb-4">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg relative inline-block rotate-[1deg] text-primary">
              Let&apos;s build something.
              <svg
                className="absolute -bottom-2 left-0 h-4 w-full stroke-current text-primary"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 100 10"
                aria-hidden
              >
                <path d="M0 5 Q 50 10, 100 2" strokeLinecap="round" strokeWidth="2" />
              </svg>
            </h1>
            <p className="font-body-lg text-body-lg mt-6 max-w-lg text-on-surface-variant">
              Reach me on any channel below — swap the placeholder links with your real handles when you
              are ready.
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-6">
            {CHANNELS.map((ch, i) => (
              <a
                key={ch.title}
                href={ch.href}
                className="group relative block outline-none"
                {...(ch.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                {ch.title === 'GitHub' ? (
                  <div className="tape-strip-contact absolute -right-3 -top-3 z-20 h-4 w-10 rotate-[45deg] transition-opacity group-hover:opacity-0" />
                ) : null}
                <div
                  className={`relative flex items-center justify-between border-[3px] border-primary bg-surface-container p-6 shadow-hard transition-all duration-200 group-hover:translate-x-[2px] group-hover:translate-y-[2px] group-hover:rotate-0 group-hover:bg-secondary group-hover:border-secondary group-hover:shadow-hard-sm ${
                    i % 3 === 0 ? 'rotate-[1deg]' : i % 3 === 1 ? 'rotate-[-1deg]' : 'rotate-[2deg]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className="material-symbols-outlined text-[32px] text-primary group-hover:text-on-secondary"
                      style={
                        ch.iconFill ? { fontVariationSettings: "'FILL' 1" } : undefined
                      }
                    >
                      {ch.icon}
                    </span>
                    <div>
                      <h2 className="font-headline-sm text-headline-sm text-primary group-hover:text-on-secondary">
                        {ch.title}
                      </h2>
                      <p className="font-body-md text-body-md text-on-surface-variant group-hover:text-on-secondary/80">
                        {ch.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined -translate-x-4 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-on-secondary group-hover:opacity-100">
                    arrow_forward
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
