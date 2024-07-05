import { ROUTE_TYPE } from '@/const/router'

const moduleName = 'link'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/bilibili`,
    name: moduleName,
    meta: {
      title: '链接',
      icon: 'Link',
    },
    children: [
      {
        name: 'bilibili',
        path: 'https://bilibili.com',
        meta: {
          title: 'b站内嵌',
          type: ROUTE_TYPE.IFRAME,
          isKeepAlive: true,
          url: 'https://bilibili.com',
        },
      },
      {
        name: 'vue',
        path: 'https://cn.vuejs.org',
        meta: {
          title: 'vue文档',
          type: ROUTE_TYPE.LINK,
          url: 'https://cn.vuejs.org',
        },
      },
    ],
  },
]
