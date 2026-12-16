import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    /** Page title, appended to the app title in the document <title>. */
    title?: string
    /** Marks the route as requiring an authenticated session. */
    requiresAuth?: boolean
  }
}

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'Home' },
  },
  {
    path: '/tools',
    name: 'tools',
    component: () => import('@/views/ToolsView.vue'),
    meta: { title: 'Tools' },
  },
  {
    /* ------------------------------------------------------ Visual Weaver docs */
    path: '/tools/visual-weaver',
    component: () => import('@/docs/DocsLayout.vue'),
    children: [
      {
        path: '',
        name: 'vw-overview',
        component: () => import('@/docs/pages/VwOverview.vue'),
        meta: { title: 'Visual Weaver — Documentation' },
      },
      {
        path: 'install',
        name: 'vw-install',
        component: () => import('@/docs/pages/VwInstall.vue'),
        meta: { title: 'Installation — Visual Weaver' },
      },
      {
        path: 'quick-start',
        name: 'vw-quick-start',
        component: () => import('@/docs/pages/VwQuickStart.vue'),
        meta: { title: 'Quick start — Visual Weaver' },
      },
      {
        path: 'playground',
        name: 'vw-playground',
        component: () => import('@/docs/pages/VwPlayground.vue'),
        meta: { title: 'Playground — Visual Weaver' },
      },
      {
        path: 'toolbars',
        name: 'vw-toolbars',
        component: () => import('@/docs/pages/VwToolbars.vue'),
        meta: { title: 'Toolbars & modes — Visual Weaver' },
      },
      {
        path: 'settings',
        name: 'vw-settings',
        component: () => import('@/docs/pages/VwSettings.vue'),
        meta: { title: 'Editor settings — Visual Weaver' },
      },
      {
        path: 'api',
        name: 'vw-api',
        component: () => import('@/docs/pages/VwApi.vue'),
        meta: { title: 'Methods & events — Visual Weaver' },
      },
      {
        path: 'math',
        name: 'vw-math',
        component: () => import('@/docs/pages/VwMath.vue'),
        meta: { title: 'Math formulas — Visual Weaver' },
      },
      {
        path: 'media',
        name: 'vw-media',
        component: () => import('@/docs/pages/VwMedia.vue'),
        meta: { title: 'Forms & media — Visual Weaver' },
      },
      {
        path: 'citations',
        name: 'vw-citations',
        component: () => import('@/docs/pages/VwCitations.vue'),
        meta: { title: 'Citations — Visual Weaver' },
      },
      {
        path: 'lite',
        name: 'vw-lite',
        component: () => import('@/docs/pages/VwLite.vue'),
        meta: { title: 'Lite build — Visual Weaver' },
      },
      {
        path: 'styling',
        name: 'vw-styling',
        component: () => import('@/docs/pages/VwStyling.vue'),
        meta: { title: 'Styling & theming — Visual Weaver' },
      },
      {
        path: 'frameworks',
        name: 'vw-frameworks',
        component: () => import('@/docs/pages/VwFrameworks.vue'),
        meta: { title: 'Frameworks — Visual Weaver' },
      },
      {
        path: 'wordpress',
        name: 'vw-wordpress',
        component: () => import('@/docs/pages/VwWordpress.vue'),
        meta: { title: 'WordPress — Visual Weaver' },
      },
      {
        path: 'python',
        name: 'vw-python',
        component: () => import('@/docs/pages/VwPython.vue'),
        meta: { title: 'Python — Visual Weaver' },
      },
      {
        path: 'security',
        name: 'vw-security',
        component: () => import('@/docs/pages/VwSecurity.vue'),
        meta: { title: 'Security & sanitizing — Visual Weaver' },
      },
      {
        path: 'troubleshooting',
        name: 'vw-troubleshooting',
        component: () => import('@/docs/pages/VwTroubleshooting.vue'),
        meta: { title: 'Troubleshooting — Visual Weaver' },
      },
      {
        path: 'changelog',
        name: 'vw-changelog',
        component: () => import('@/docs/pages/VwChangelog.vue'),
        meta: { title: 'Changelog — Visual Weaver' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Not Found' },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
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
