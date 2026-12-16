/**
 * Visual Weaver's documentation shell configuration.
 *
 * This is the only file that knows the tool's name, routes, repository and
 * version — the shared shell (components/docs/DocsShell.vue) just renders it.
 */
import type { DocsShellConfig } from '@/config/docs'
import { DOCS_NAV } from '@/config/visual_weaver/navigation'

export const visualWeaverDocs: DocsShellConfig = {
  brand: {
    name: 'Visual Weaver',
    badge: 'docs',
    logo: '/visual-weaver-logo-256.png',
    icon: 'wand-magic-sparkles',
    iconClass: 'fa-sharp-duotone fa-solid fa-wand-magic-sparkles',
  },
  brandRoute: 'home',
  nav: DOCS_NAV,
  breadcrumb: { label: 'Documentation', name: 'vw-overview' },
  cta: { label: 'Playground', icon: 'flask-vial', name: 'vw-playground' },
  source: {
    href: 'https://github.com/KEHEM-IT/Visual-Weaver',
    label: 'Visual Weaver source',
    ariaLabel: 'Visual Weaver on GitHub',
  },
  version: 'Docs for visual-weaver 1.3.3',
}
