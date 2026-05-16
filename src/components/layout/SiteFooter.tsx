export function SiteFooter() {
  return (
    <footer className="z-10 mt-gutter w-full border-t-2 border-dashed border-outline-variant bg-surface-container-low">
      <div className="mx-auto flex min-h-[80px] max-w-[1200px] flex-col items-center justify-between gap-4 px-margin-mobile py-unit md:flex-row md:gap-0 md:px-margin-desktop">
        <span className="font-headline-sm text-headline-sm text-primary">XU</span>
        <p className="font-body-md text-body-md my-4 text-center text-on-surface-variant md:my-0">
          © 2026 XU • Built with Ink &amp; Pixels
        </p>
        <div className="flex items-center gap-4">
          <a
            className="font-body-md text-body-md text-on-surface-variant decoration-dashed decoration-2 transition-transform hover:skew-x-2 hover:underline"
            href="mailto:hello@example.com"
          >
            Email
          </a>
          <a
            className="font-body-md text-body-md text-on-surface-variant decoration-dashed decoration-2 transition-transform hover:skew-x-2 hover:underline"
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="font-body-md text-body-md text-on-surface-variant decoration-dashed decoration-2 transition-transform hover:skew-x-2 hover:underline"
            href="https://dribbble.com"
            target="_blank"
            rel="noreferrer"
          >
            Dribbble
          </a>
        </div>
      </div>
    </footer>
  )
}
