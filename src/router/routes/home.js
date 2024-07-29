const moduleName = 'home'

export default [
  {
    path: '/' + moduleName,
    component: '/' + moduleName,
    name: moduleName,
    meta: {
      title: '首页',
      icon: 'Monitor',
      moduleName,
      isAffix: true,
      showTitle: false,
    },
  },
]
