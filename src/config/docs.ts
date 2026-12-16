/**
 * Shared shape of a documentation shell configuration.
 *
 * A tool describes its docs with one object of this shape (see
 * `src/config/visual_weaver/docs.ts`) and hands it to `components/docs/DocsShell.vue`.
 * Nothing in the shell knows about any particular tool, so a new tool gets the
 * whole docs experience — sidebar, search, on-this-page rail, prev/next, skeleton
 * transitions — by writing that one object.
 */

export interface DocsNavLink {
  /** Route name, resolved through Vue Router. */
  name: string
  label: string
  /** Font Awesome icon name, e.g. `rocket`. Rendered through `iconClass()`. */
  icon: string
  /** Short line shown on overview cards and in search results. */
  summary?: string
}

export interface DocsNavGroup {
  title: string
  icon: string
  items: DocsNavLink[]
}

export interface DocsBrand {
  /** Product name next to the mark, e.g. "Visual Weaver". */
  name: string
  /** Small pill after the name, e.g. "docs". */
  badge?: string
  /**
   * Logo image for the mark (a path under `public/`, e.g. `/visual-weaver-logo-256.png`).
   * Takes precedence over `icon` / `iconClass` when set.
   */
  logo?: string
  /** Font Awesome icon name for the mark. */
  icon: string
  /**
   * Full class string for the mark when one icon needs a specific family or
   * style beyond `iconClass()`, e.g. `fa-sharp-duotone fa-solid fa-wand-magic-sparkles`.
   */
  iconClass?: string
}

export interface DocsShellConfig {
  brand: DocsBrand
  /** Route name the brand links to (usually `home`). */
  brandRoute: string
  /** Grouped sidebar navigation. Also drives search and prev/next. */
  nav: DocsNavGroup[]
  /** First crumb of the breadcrumb bar. */
  breadcrumb: { label: string; name: string }
  /** Primary action in the topbar. */
  cta?: { label: string; icon: string; name: string }
  /** Source link in the topbar and in the page footer. */
  source?: { href: string; label: string; ariaLabel: string }
  /** Version line at the right of the page footer. */
  version?: string
}

/** Flattened, ordered list of every page in a navigation tree. */
export function flattenNav(nav: DocsNavGroup[]): DocsNavLink[] {
  return nav.flatMap((group) => group.items)
}
