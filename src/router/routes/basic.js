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
    path: '/register',
    name: 'register',
    component: () => import('@/views/register/index.vue'),
    meta: {
      title: '注册新账号',
    },
  },
  {
    path: '/error',
    name: 'error',
    component: () => import('@/views/exception/error.vue'),
    meta: {
      title: '错误页面',
    },
  },
]

export const notfoundRoute = {
  path: '/:pathMatch(.*)*',
  name: 'notfound',
  meta: { hidden: true, title: '404' },
  component: () => import('@/views/exception/notfound.vue'),
}
