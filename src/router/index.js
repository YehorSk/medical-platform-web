import { watch } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

import i18n from '@/plugins/i18n'
import AdminLayout from '@/layouts/AdminLayout.vue'

// TODO: there is no authentication yet. Add an admin-only guard together with the real login.
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { title: 'login.title' },
    },
    {
      path: '/',
      component: AdminLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/DashboardView.vue'),
          meta: { title: 'menu.dashboard' },
        },
        {
          path: 'doctors',
          name: 'doctors',
          component: () => import('@/views/DoctorsView.vue'),
          meta: { title: 'menu.doctors' },
        },
        {
          path: 'specializations',
          name: 'specializations',
          component: () => import('@/views/SpecializationsView.vue'),
          meta: { title: 'menu.specializations' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: 'notFound.title' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

watch(
  [router.currentRoute, i18n.global.locale],
  ([route]) => {
    const app = i18n.global.t('app.name')
    document.title = route.meta.title ? `${i18n.global.t(route.meta.title)} | ${app}` : app
  },
)

export default router
