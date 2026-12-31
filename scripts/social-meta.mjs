/**
 * Writes one static HTML file per public page into dist/, each with its own
 * <title>, description, canonical URL, Open Graph and Twitter Card tags.
 *
 * Why: the site is a single-page app, so every URL serves the same index.html.
 * Link-preview crawlers (Facebook, X/Twitter, LinkedIn, Slack, WhatsApp...) do
 * not run JavaScript, so they only ever see the generic head. A static file per
 * route gives them the right tags. The app bundle is the same, so client-side
 * navigation and the router are unchanged.
 *
 * Runs after `vite build`. Fails the build if a referenced image is missing.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const DIST = join(ROOT, 'dist')
const ORIGIN = 'https://tools.kehem.com'
const SITE = 'KEHEM IT Tools'

const IMG = {
  default: '/og/kehem-tools-1200x630.png',
  visualWeaver: '/og/visual-weaver-1200x630.png',
  mekholi: '/og/mekholi-1200x630.png',
}

const IMG_ALT = {
  default: 'KEHEM IT Tools — internal web tools and documentation',
  visualWeaver: 'Visual Weaver — zero-dependency rich-text editor',
  mekholi: 'মেখলি ফন্ট — Mekholi Font, the first Bishnupriya Manipuri font',
}

/** Every public page. `title` is the page's own name; the site name is appended. */
const PAGES = [
  {
    path: '/',
    title: SITE,
    description:
      'KEHEM IT Tools — internal web tools, including full documentation for Visual Weaver, the zero-dependency rich-text editor, and the Mekholi Bishnupriya Manipuri font.',
    image: IMG.default,
    alt: IMG_ALT.default,
    full: true,
  },
  {
    path: '/tools',
    title: 'Tools',
    description:
      'Documentation and utilities maintained by KEHEM IT: Visual Weaver and the Mekholi font, with guides, playgrounds and reference.',
    image: IMG.default,
    alt: IMG_ALT.default,
  },

  /* ----------------------------------------------------- Visual Weaver */
  vw(
    '/tools/visual-weaver',
    'Visual Weaver — Documentation',
    'Zero-dependency rich-text editor for JavaScript and TypeScript apps, with docs, API reference and a live playground.',
  ),
  vw(
    '/tools/visual-weaver/install',
    'Installation — Visual Weaver',
    'Install Visual Weaver from npm or jsDelivr, pinned to the right release.',
  ),
  vw(
    '/tools/visual-weaver/quick-start',
    'Quick start — Visual Weaver',
    'Mount your first Visual Weaver editor in under a minute and read the HTML back out.',
  ),
  vw(
    '/tools/visual-weaver/playground',
    'Playground — Visual Weaver',
    'A live Visual Weaver editor wired to a settings panel. Try every option in the browser.',
  ),
  vw(
    '/tools/visual-weaver/toolbars',
    'Toolbars & modes — Visual Weaver',
    'Top, floating or both toolbars, custom layouts and per-instance tool disabling.',
  ),
  vw(
    '/tools/visual-weaver/settings',
    'Editor settings — Visual Weaver',
    'Every Visual Weaver option: modes, placeholder, height, sanitizing and more.',
  ),
  vw(
    '/tools/visual-weaver/api',
    'Methods & events — Visual Weaver',
    'The Visual Weaver instance API for reading content, inserting objects, listening for changes and cleaning up.',
  ),
  vw(
    '/tools/visual-weaver/math',
    'Math formulas — Visual Weaver',
    'Opt-in LaTeX formula authoring with live preview and native MathML export.',
  ),
  vw(
    '/tools/visual-weaver/media',
    'Forms & media — Visual Weaver',
    'Resizable images, video embeds, tables and form integration in Visual Weaver.',
  ),
  vw(
    '/tools/visual-weaver/citations',
    'Citations — Visual Weaver',
    'Citations and references in Visual Weaver documents.',
  ),
  vw(
    '/tools/visual-weaver/lite',
    'Lite build — Visual Weaver',
    'The smaller Lite build of Visual Weaver for everyday formatting.',
  ),
  vw(
    '/tools/visual-weaver/styling',
    'Styling & theming — Visual Weaver',
    'Style and theme Visual Weaver with CSS variables and light and dark themes.',
  ),
  vw(
    '/tools/visual-weaver/frameworks',
    'Frameworks — Visual Weaver',
    'Using Visual Weaver in modern JavaScript frameworks.',
  ),
  vw(
    '/tools/visual-weaver/wordpress',
    'WordPress — Visual Weaver',
    'Using Visual Weaver in WordPress.',
  ),
  vw(
    '/tools/visual-weaver/python',
    'Python — Visual Weaver',
    'Using Visual Weaver from Python web applications.',
  ),
  vw(
    '/tools/visual-weaver/security',
    'Security & sanitizing — Visual Weaver',
    'What the Visual Weaver editor filters, what it does not, and how to sanitize HTML on the server.',
  ),
  vw(
    '/tools/visual-weaver/troubleshooting',
    'Troubleshooting — Visual Weaver',
    'Common Visual Weaver problems and how to fix them.',
  ),
  vw(
    '/tools/visual-weaver/changelog',
    'Changelog — Visual Weaver',
    'Release history for Visual Weaver.',
  ),

  /* ----------------------------------------------------------- Mekholi */
  mk(
    '/tools/mekholi',
    'Mekholi — Documentation',
    'Mekholi is an experimental serif for Bishnupriya Manipuri in Bengali script: 18 static styles in TTF, WOFF and WOFF2, under SIL OFL 1.1.',
  ),
  mk(
    '/tools/mekholi/install',
    'Installation — Mekholi',
    'Install Mekholi on Windows, macOS or Linux, or self-host the web files on your own site.',
  ),
  mk(
    '/tools/mekholi/playground',
    'Playground — Mekholi',
    'Type your own text, switch Mekholi weights and styles, and check which characters the font maps.',
  ),
  mk(
    '/tools/mekholi/weights',
    'Weights & styles — Mekholi',
    'All 18 Mekholi styles: nine weights, each upright and slanted, with the file for each.',
  ),
  mk(
    '/tools/mekholi/coverage',
    'Coverage & shaping — Mekholi',
    'Which characters Mekholi maps, known gaps in the Bengali block, and how the script is shaped.',
  ),
  mk(
    '/tools/mekholi/print',
    'Print workflow — Mekholi',
    'Checks to run before publishing Mekholi in print, PDF or other documents.',
  ),
  mk(
    '/tools/mekholi/license',
    'License — Mekholi',
    'Mekholi is licensed under SIL OFL 1.1. Copyright notices, Reserved Font Names and redistribution rules.',
  ),
  mk(
    '/tools/mekholi/validation',
    'Validation & limits — Mekholi',
    'What the Mekholi checks cover, what a pass means, and what still needs native-language review.',
  ),
  mk(
    '/tools/mekholi/contribute',
    'Build & contribute — Mekholi',
    'Rebuild the Mekholi static fonts from source, regenerate the documentation, and report issues.',
  ),
  mk(
    '/tools/mekholi/troubleshooting',
    'Troubleshooting — Mekholi',
    'Boxes, wrong weights, stale caches and clipped marks with Mekholi, and how to narrow them down.',
  ),
]

function vw(path, title, description) {
  return { path, title, description, image: IMG.visualWeaver, alt: IMG_ALT.visualWeaver }
}

function mk(path, title, description) {
  return { path, title, description, image: IMG.mekholi, alt: IMG_ALT.mekholi }
}

const esc = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

function headFor(page) {
  const fullTitle = page.full ? page.title : `${page.title} · ${SITE}`
  const url = `${ORIGIN}${page.path === '/' ? '/' : page.path}`
  const imageUrl = `${ORIGIN}${page.image}`
  const t = esc(fullTitle)
  const d = esc(page.description)
  const a = esc(page.alt)
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${imageUrl}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${a}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${imageUrl}" />`,
    `<meta name="twitter:image:alt" content="${a}" />`,
  ].join('\n    ')
}

function build() {
  const template = readFileSync(join(DIST, 'index.html'), 'utf8')

  for (const page of PAGES) {
    if (!existsSync(join(DIST, page.image))) {
      throw new Error(`Social image missing from dist: ${page.image} (used by ${page.path})`)
    }

    let html = template
      .replace(/<title>[\s\S]*?<\/title>/i, '')
      .replace(/<meta\s+name="description"[\s\S]*?\/?>/i, '')
    if (!/<\/head>/i.test(html)) throw new Error('dist/index.html has no </head>')
    html = html.replace(/<\/head>/i, `    ${headFor(page)}\n  </head>`)

    const target =
      page.path === '/' ? join(DIST, 'index.html') : join(DIST, page.path, 'index.html')
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, html)
  }

  console.log(`social-meta: wrote ${PAGES.length} pages with Open Graph and Twitter tags`)
}

build()
