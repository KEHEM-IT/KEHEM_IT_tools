/**
 * Font Awesome 6 Pro icon helpers.
 *
 * Brand glyphs (`npm`, `js`, `python`, `wordpress`, `vuejs`, `react`, `github`, …)
 * only exist in the `fa-brands` font family. They are declared in `all.css` as plain
 * `.fa-<name>` rules that set `--fa`, so rendering them with `fa-solid` yields an empty
 * box instead of the logo. Everything else lives in the solid family.
 */

/** Brand icon names we render anywhere on the site. */
export const BRAND_ICONS = new Set<string>([
  'npm',
  'js',
  'node',
  'node-js',
  'python',
  'wordpress',
  'wordpress-simple',
  'vuejs',
  'react',
  'github',
  'git',
  'html5',
  'css3',
  'sass',
  'less',
  'php',
  'laravel',
  'drupal',
  'joomla',
  'jsfiddle',
  'figma',
  'chrome',
  'firefox',
  'safari',
])

/** `iconClass('npm')` → `fa-brands fa-npm`; `iconClass('code')` → `fa-solid fa-code`. */
export function iconClass(name: string): string {
  const clean = name.replace(/^fa-/, '')
  return `${BRAND_ICONS.has(clean) ? 'fa-brands' : 'fa-solid'} fa-${clean}`
}

/** Regular-style icons we rely on (copy, comments, …). */
export const REGULAR_ICONS = new Set<string>([
  'copy',
  'comment',
  'comments',
  'clock',
  'calendar',
  'file',
  'folder',
  'lightbulb',
])

/** Full class string incl. the `fa-regular` family, for buttons and badges. */
export function regularIconClass(name: string): string {
  const clean = name.replace(/^fa-/, '')
  return `${REGULAR_ICONS.has(clean) ? 'fa-regular' : 'fa-solid'} fa-${clean}`
}

/** Icon name for every technology mentioned in the docs, keyed by label. */
export const TECH_ICONS: Record<string, string> = {
  npm: 'npm',
  'ES module': 'js',
  CommonJS: 'js',
  JavaScript: 'js',
  Node: 'node-js',
  Python: 'python',
  WordPress: 'wordpress',
  Vue: 'vuejs',
  React: 'react',
  GitHub: 'github',
}
