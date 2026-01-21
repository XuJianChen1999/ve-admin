/*
 * @Author: Xujianchen
 * @Date: 2026-01-12 15:08:30
 * @LastEditTime: 2026-01-13 09:28:32
 * @LastEditors: Xujianchen
 * @Description: 错误路由
 */
import { ERROR_NAME, NOTFOUND_NAME } from '@/constant/router'

export const errorRoutes = [
  {
    path: `/${ERROR_NAME}`,
    name: ERROR_NAME,
    component: () => import('@/views/exception/error.vue'),
    meta: {
      title: '错误',
      titleEn: 'Error',
      hidden: true,
    },
  },
  {
    path: `/${NOTFOUND_NAME}`,
    name: NOTFOUND_NAME,
    meta: {
      title: '404',
      titleEn: 'Not Found',
      hidden: true,
    },
    component: () => import('@/views/exception/notfound.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/exception/notfound.vue'),
  },
]
