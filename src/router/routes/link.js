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
          type: 'iframe',
          isKeepAlive: true,
          url: 'https://bilibili.com',
        },
      },
      {
        name: 'vue',
        path: 'https://cn.vuejs.org',
        meta: {
          title: 'vue文档',
          type: 'link',
          url: 'https://bilibili.com',
        },
      },
    ],
  },
]
