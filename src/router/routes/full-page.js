const moduleName = 'full-page'

export default [
  {
    path: `/${moduleName}`,
    component: `/${moduleName}`,
    name: moduleName,
    meta: {
      title: '全屏页面',
      icon: 'FullScreen',
      moduleName,
      fullPage: true,
    },
  },
]
