import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { visualWeaverPages } from '@/pages/visual_weaver'
import { mekholiPages } from '@/pages/mekholi'

declare module 'vue-router' {
  interface RouteMeta {
    /** Page title, appended to the app title in the document <title>. */
    title?: string
    /** Marks the route as requiring an authenticated session. */
    requiresAuth?: boolean
    /**
     * Route renders inside a documentation shell and takes the full viewport
     * instead of the site header and footer. Set on the shell's parent route.
     */
    docsShell?: boolean
  }
}

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: { title: 'Home' },
  },
  {
    path: '/tools',
    name: 'tools',
    component: () => import('@/pages/ToolsPage.vue'),
    meta: { title: 'Tools' },
  },
  {
    /* ------------------------------------------------------ Visual Weaver docs */
    path: '/tools/visual-weaver',
    component: () => import('@/components/visual_weaver/DocsLayout.vue'),
    meta: { docsShell: true },
    children: [
      {
        path: '',
        name: 'vw-overview',
        component: visualWeaverPages['vw-overview'],
        meta: { title: 'Visual Weaver — Documentation' },
      },
      {
        path: 'install',
        name: 'vw-install',
        component: visualWeaverPages['vw-install'],
        meta: { title: 'Installation — Visual Weaver' },
      },
      {
        path: 'quick-start',
        name: 'vw-quick-start',
        component: visualWeaverPages['vw-quick-start'],
        meta: { title: 'Quick start — Visual Weaver' },
      },
      {
        path: 'playground',
        name: 'vw-playground',
        component: visualWeaverPages['vw-playground'],
        meta: { title: 'Playground — Visual Weaver' },
      },
      {
        path: 'toolbars',
        name: 'vw-toolbars',
        component: visualWeaverPages['vw-toolbars'],
        meta: { title: 'Toolbars & modes — Visual Weaver' },
      },
      {
        path: 'settings',
        name: 'vw-settings',
        component: visualWeaverPages['vw-settings'],
        meta: { title: 'Editor settings — Visual Weaver' },
      },
      {
        path: 'api',
        name: 'vw-api',
        component: visualWeaverPages['vw-api'],
        meta: { title: 'Methods & events — Visual Weaver' },
      },
      {
        path: 'math',
        name: 'vw-math',
        component: visualWeaverPages['vw-math'],
        meta: { title: 'Math formulas — Visual Weaver' },
      },
      {
        path: 'media',
        name: 'vw-media',
        component: visualWeaverPages['vw-media'],
        meta: { title: 'Forms & media — Visual Weaver' },
      },
      {
        path: 'citations',
        name: 'vw-citations',
        component: visualWeaverPages['vw-citations'],
        meta: { title: 'Citations — Visual Weaver' },
      },
      {
        path: 'lite',
        name: 'vw-lite',
        component: visualWeaverPages['vw-lite'],
        meta: { title: 'Lite build — Visual Weaver' },
      },
      {
        path: 'styling',
        name: 'vw-styling',
        component: visualWeaverPages['vw-styling'],
        meta: { title: 'Styling & theming — Visual Weaver' },
      },
      {
        path: 'frameworks',
        name: 'vw-frameworks',
        component: visualWeaverPages['vw-frameworks'],
        meta: { title: 'Frameworks — Visual Weaver' },
      },
      {
        path: 'wordpress',
        name: 'vw-wordpress',
        component: visualWeaverPages['vw-wordpress'],
        meta: { title: 'WordPress — Visual Weaver' },
      },
      {
        path: 'python',
        name: 'vw-python',
        component: visualWeaverPages['vw-python'],
        meta: { title: 'Python — Visual Weaver' },
      },
      {
        path: 'security',
        name: 'vw-security',
        component: visualWeaverPages['vw-security'],
        meta: { title: 'Security & sanitizing — Visual Weaver' },
      },
      {
        path: 'troubleshooting',
        name: 'vw-troubleshooting',
        component: visualWeaverPages['vw-troubleshooting'],
        meta: { title: 'Troubleshooting — Visual Weaver' },
      },
      {
        path: 'changelog',
        name: 'vw-changelog',
        component: visualWeaverPages['vw-changelog'],
        meta: { title: 'Changelog — Visual Weaver' },
      },
    ],
  },
  {
    /* ------------------------------------------------------ Mekholi docs */
    path: '/tools/mekholi',
    component: () => import('@/components/mekholi/DocsLayout.vue'),
    meta: { docsShell: true },
    children: [
      {
        path: '',
        name: 'mk-overview',
        component: mekholiPages['mk-overview'],
        meta: { title: 'Mekholi — Documentation' },
      },
      {
        path: 'install',
        name: 'mk-install',
        component: mekholiPages['mk-install'],
        meta: { title: 'Installation — Mekholi' },
      },
      {
        path: 'playground',
        name: 'mk-playground',
        component: mekholiPages['mk-playground'],
        meta: { title: 'Playground — Mekholi' },
      },
      {
        path: 'weights',
        name: 'mk-weights',
        component: mekholiPages['mk-weights'],
        meta: { title: 'Weights & styles — Mekholi' },
      },
      {
        path: 'coverage',
        name: 'mk-coverage',
        component: mekholiPages['mk-coverage'],
        meta: { title: 'Coverage & shaping — Mekholi' },
      },
      {
        path: 'print',
        name: 'mk-print',
        component: mekholiPages['mk-print'],
        meta: { title: 'Print workflow — Mekholi' },
      },
      {
        path: 'license',
        name: 'mk-license',
        component: mekholiPages['mk-license'],
        meta: { title: 'License — Mekholi' },
      },
      {
        path: 'validation',
        name: 'mk-validation',
        component: mekholiPages['mk-validation'],
        meta: { title: 'Validation & limits — Mekholi' },
      },
      {
        path: 'contribute',
        name: 'mk-contribute',
        component: mekholiPages['mk-contribute'],
        meta: { title: 'Build & contribute — Mekholi' },
      },
      {
        path: 'troubleshooting',
        name: 'mk-troubleshooting',
        component: mekholiPages['mk-troubleshooting'],
        meta: { title: 'Troubleshooting — Mekholi' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: { title: 'Not Found' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      // vue-router positions an `el` at the very top of the viewport, ignoring the
      // element's `scroll-margin-top` — which is exactly what keeps a heading clear
      // of the sticky topbar. Pass that margin through as the offset instead.
      const target = document.querySelector(to.hash)
      if (!target) {
        // The target is rendered by a lazy page chunk that is not mounted yet; the
        // docs shell scrolls to the hash once the page has swapped in.
        return false
      }
      const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0
      return { el: to.hash, top: margin, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

const APP_TITLE = import.meta.env.VITE_APP_TITLE || 'KEHEM IT Tools'

router.afterEach((to, from, failure) => {
  if (failure) return
  const title = to.meta.title
  document.title = title ? `${title} · ${APP_TITLE}` : APP_TITLE
  if (to.path !== from.path) {
    // Keep the scroll container at the top on a fresh navigation, and let assistive
    // tech know the page changed even though the document itself did not reload.
    window.requestAnimationFrame(() => {
      document.documentElement.dataset.route = to.name ? String(to.name) : 'unknown'
    })
  }
})

export default router
