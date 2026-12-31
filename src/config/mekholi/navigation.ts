import type { DocsNavGroup } from '@/config/docs'

/**
 * Single source of truth for the Mekholi documentation navigation.
 * Sidebar, overview cards, previous/next links and search all read from here.
 */
export const DOCS_NAV: DocsNavGroup[] = [
  {
    title: 'Getting started',
    icon: 'flag-checkered',
    items: [
      {
        name: 'mk-overview',
        label: 'Introduction',
        icon: 'circle-info',
        summary: 'What Mekholi is, its status, and what ships in the family.',
      },
      {
        name: 'mk-install',
        label: 'Installation',
        icon: 'download',
        summary: 'Desktop installs for Windows, macOS and Linux, and self-hosting on the web.',
      },
      {
        name: 'mk-playground',
        label: 'Playground',
        icon: 'flask-vial',
        summary: 'Type your own text, switch weights and styles, and check character coverage.',
      },
    ],
  },
  {
    title: 'Reference',
    icon: 'book',
    items: [
      {
        name: 'mk-weights',
        label: 'Weights & styles',
        icon: 'sliders',
        summary: 'All 18 static styles, what each file is, and which labels are experimental.',
      },
      {
        name: 'mk-coverage',
        label: 'Coverage & shaping',
        icon: 'table-cells',
        summary: 'Mapped code points, known gaps, and how the script is shaped.',
      },
      {
        name: 'mk-print',
        label: 'Print workflow',
        icon: 'print',
        summary: 'Checks to run before publishing print or PDF documents.',
      },
      {
        name: 'mk-license',
        label: 'License',
        icon: 'scale-balanced',
        summary: 'SIL OFL 1.1, copyright notices, Reserved Font Names and redistribution rules.',
      },
      {
        name: 'mk-validation',
        label: 'Validation & limits',
        icon: 'clipboard-check',
        summary: 'What the checks cover, what a pass means, and what still needs review.',
      },
      {
        name: 'mk-contribute',
        label: 'Build & contribute',
        icon: 'hammer',
        summary: 'Rebuild the static fonts from source, regenerate the docs, and report issues.',
      },
      {
        name: 'mk-troubleshooting',
        label: 'Troubleshooting',
        icon: 'wrench',
        summary: 'Boxes, wrong weights, stale caches and clipped marks.',
      },
    ],
  },
]
