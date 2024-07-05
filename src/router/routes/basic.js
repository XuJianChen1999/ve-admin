import { REDIRECT_PATH, LAYOUT_NAME, LOGIN_NAME } from '@/const/router'

export const basicRoutes = [
  {
    path: '/',
    name: LAYOUT_NAME,
    component: () => import('@/layout/index.vue'),
    redirect: REDIRECT_PATH,
    children: [],
  },
  {
    path: `/${LOGIN_NAME}`,
    name: LOGIN_NAME,
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
    },
  },
  {
    path: '/forgetPassword',
    name: 'forgetPassword',
    component: () => import('@/views/forget-password/index.vue'),
    meta: {
      title: '忘记密码',
    },
  },
  {
    path: '/createAccount',
    name: 'createAccount',
    component: () => import('@/views/create-account/index.vue'),
    meta: {
      title: '忘记密码',
    },
  },
]

export const notfoundRoute = {
  path: '/:pathMatch(.*)*',
  name: 'notfound',
  meta: { hidden: true },
  component: () => import('@/views/exception/notfound.vue'),
}
