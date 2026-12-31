/**
 * Mekholi documentation pages.
 *
 * One entry per guide, in navigation order. The route table imports these lazily
 * and `config/mekholi/navigation.ts` describes how they appear in the sidebar;
 * a new page needs an entry in both.
 */
export const mekholiPages = {
  'mk-overview': () => import('./Overview.vue'),
  'mk-install': () => import('./Install.vue'),
  'mk-playground': () => import('./Playground.vue'),
  'mk-weights': () => import('./Weights.vue'),
  'mk-coverage': () => import('./Coverage.vue'),
  'mk-print': () => import('./Print.vue'),
  'mk-license': () => import('./License.vue'),
  'mk-validation': () => import('./Validation.vue'),
  'mk-contribute': () => import('./Contribute.vue'),
  'mk-troubleshooting': () => import('./Troubleshooting.vue'),
} as const
