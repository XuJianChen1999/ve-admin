import { LAYOUT_NAME, LOGIN_NAME, REDIRECT_HOME_NAME } from '@/constant/router'

export const basicRoutes = [
  {
    path: '/',
    redirect: `/${REDIRECT_HOME_NAME}`,
  },
  {
    path: `/${LAYOUT_NAME}`,
    name: LAYOUT_NAME,
    component: () => import('@/layouts/index.vue'),
    children: [],
  },
  {
    path: `/${LOGIN_NAME}`,
    name: LOGIN_NAME,
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
      titleEn: 'Login',
    },
  },
  {
    path: '/forgetPassword',
    name: 'forgetPassword',
    component: () => import('@/views/forget-password/index.vue'),
    meta: {
      title: '忘记密码',
      titleEn: 'Forget Password',
    },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/register/index.vue'),
    meta: {
      title: '注册新账号',
      titleEn: 'Register',
    },
  },
]
