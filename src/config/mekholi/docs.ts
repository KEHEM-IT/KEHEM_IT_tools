/**
 * Mekholi's documentation shell configuration.
 *
 * This is the only file that knows the font's name, routes, repository and
 * version. The shared shell (components/docs/DocsShell.vue) just renders it.
 */
import type { DocsShellConfig } from '@/config/docs'
import { DOCS_NAV } from '@/config/mekholi/navigation'

export const mekholiDocs: DocsShellConfig = {
  brand: {
    name: 'Mekholi',
    badge: 'font',
    logo: '/mekholi-logo-256.png',
    icon: 'font',
    iconClass: 'fa-solid fa-font',
  },
  brandRoute: 'home',
  nav: DOCS_NAV,
  breadcrumb: { label: 'Documentation', name: 'mk-overview' },
  cta: { label: 'Playground', icon: 'flask-vial', name: 'mk-playground' },
  source: {
    href: 'https://github.com/sisir-sinha/Mekholi-Fonts',
    label: 'Mekholi source',
    ariaLabel: 'Mekholi font source on GitHub',
  },
  version: 'Docs for Mekholi 1.0 (experimental)',
}
