export interface NavLink {
  /** Route name, resolved through Vue Router. */
  name: string
  label: string
  /** Font Awesome 6 Pro icon name, e.g. `rocket`. Rendered as `fa-solid fa-<name>`. */
  icon: string
  /** Short line shown on overview cards. */
  summary?: string
}

export interface NavGroup {
  title: string
  icon: string
  items: NavLink[]
}

/**
 * Single source of truth for the documentation navigation.
 * Sidebar, overview cards, previous/next links and the search all read from here.
 */
export const DOCS_NAV: NavGroup[] = [
  {
    title: 'Getting started',
    icon: 'flag-checkered',
    items: [
      {
        name: 'vw-overview',
        label: 'Introduction',
        icon: 'circle-info',
        summary: 'What Visual Weaver is, its two builds, and how the pieces fit together.',
      },
      {
        name: 'vw-install',
        label: 'Installation',
        icon: 'download',
        summary: 'npm, jsDelivr CDN and self-hosted setups, pinned to the right release.',
      },
      {
        name: 'vw-quick-start',
        label: 'Quick start',
        icon: 'bolt',
        summary: 'Mount your first editor in under a minute and read the HTML back out.',
      },
      {
        name: 'vw-playground',
        label: 'Playground',
        icon: 'flask-vial',
        summary: 'A live editor wired to a settings panel — try every option in the browser.',
      },
    ],
  },
  {
    title: 'Guides',
    icon: 'compass',
    items: [
      {
        name: 'vw-toolbars',
        label: 'Toolbars & modes',
        icon: 'sliders',
        summary: 'Top, floating or both. Custom layouts and per-instance tool disabling.',
      },
      {
        name: 'vw-settings',
        label: 'Editor settings',
        icon: 'gear',
        summary: 'Every option with its default, type and behaviour.',
      },
      {
        name: 'vw-api',
        label: 'Methods & events',
        icon: 'code',
        summary: 'Read, write, insert, listen and tear down an editor instance.',
      },
      {
        name: 'vw-math',
        label: 'Math formulas',
        icon: 'square-root-variable',
        summary: 'Optional LaTeX authoring with KaTeX and native MathML export.',
      },
      {
        name: 'vw-media',
        label: 'Forms & media',
        icon: 'photo-film',
        summary: 'Images, uploads, ImgBB, video embeds, tables and captions.',
      },
      {
        name: 'vw-citations',
        label: 'Citations',
        icon: 'quote-left',
        summary: 'Linked superscript citations and a generated references section.',
      },
    ],
  },
  {
    title: 'Builds',
    icon: 'cubes',
    items: [
      {
        name: 'vw-lite',
        label: 'Lite build',
        icon: 'feather',
        summary: 'A smaller download for everyday formatting, lists and citations.',
      },
      {
        name: 'vw-styling',
        label: 'Styling & theming',
        icon: 'palette',
        summary: 'CSS variables, dark mode, design tokens and the class reference.',
      },
    ],
  },
  {
    title: 'Integrations',
    icon: 'plug',
    items: [
      {
        name: 'vw-frameworks',
        label: 'Frameworks',
        icon: 'layer-group',
        summary: 'React, Next.js, Vue, Nuxt and vanilla JavaScript wrappers.',
      },
      {
        name: 'vw-wordpress',
        label: 'WordPress',
        icon: 'wordpress',
        summary: 'Shortcode, enqueueing and the plugin file.',
      },
      {
        name: 'vw-python',
        label: 'Python',
        icon: 'python',
        summary: 'Flask and Django views with server-side handling.',
      },
    ],
  },
  {
    title: 'Reference',
    icon: 'book',
    items: [
      {
        name: 'vw-security',
        label: 'Security & sanitizing',
        icon: 'shield-halved',
        summary: 'What the editor filters, and what your server must do instead.',
      },
      {
        name: 'vw-troubleshooting',
        label: 'Troubleshooting',
        icon: 'wrench',
        summary: 'Common failures, browser caveats and production notes.',
      },
      {
        name: 'vw-changelog',
        label: 'Changelog',
        icon: 'clock-rotate-left',
        summary: 'Released versions of Visual Weaver, newest first.',
      },
    ],
  },
]

/** Flattened, ordered list of every documentation page. */
export const DOCS_PAGES: NavLink[] = DOCS_NAV.flatMap((group) => group.items)
