import { REDIRECT_PATH } from '@/const'

export const basicRoutes = [
  {
    path: '/',
    name: 'layout',
    component: () => import('@/layout/index.vue'),
    redirect: REDIRECT_PATH,
    children: [],
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
    },
  },
]

export const notfoundRoute = {
  path: '/:pathMatch(.*)*',
  name: 'notfound',
  meta: { hidden: true },
  component: () => import('@/views/exception/notfound.vue'),
}
