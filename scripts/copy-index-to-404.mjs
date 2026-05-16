import { copyFileSync } from 'node:fs'

/** GitHub Pages SPA fallback: unknown paths serve `404.html` with the same bundle as `index.html`. */
copyFileSync('docs/index.html', 'docs/404.html')
