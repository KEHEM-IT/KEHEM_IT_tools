/**
 * Visual Weaver documentation pages.
 *
 * One entry per guide, in navigation order. The route table imports these lazily
 * and `config/visual_weaver/navigation.ts` describes how they appear in the sidebar;
 * a new page needs an entry in both.
 */
export const visualWeaverPages = {
  'vw-overview': () => import('./Overview.vue'),
  'vw-install': () => import('./Install.vue'),
  'vw-quick-start': () => import('./QuickStart.vue'),
  'vw-playground': () => import('./Playground.vue'),
  'vw-toolbars': () => import('./Toolbars.vue'),
  'vw-settings': () => import('./Settings.vue'),
  'vw-api': () => import('./Api.vue'),
  'vw-math': () => import('./Math.vue'),
  'vw-media': () => import('./Media.vue'),
  'vw-citations': () => import('./Citations.vue'),
  'vw-lite': () => import('./Lite.vue'),
  'vw-styling': () => import('./Styling.vue'),
  'vw-frameworks': () => import('./Frameworks.vue'),
  'vw-wordpress': () => import('./Wordpress.vue'),
  'vw-python': () => import('./Python.vue'),
  'vw-security': () => import('./Security.vue'),
  'vw-troubleshooting': () => import('./Troubleshooting.vue'),
  'vw-changelog': () => import('./Changelog.vue'),
} as const
