const moduleName = 'about'

export default [
  {
    path: `/${moduleName}`,
    component: `/${moduleName}`,
    name: moduleName,
    meta: {
      title: '关于项目',
      icon: 'InfoFilled',
      moduleName,
      isAffix: true,
    },
  },
]
