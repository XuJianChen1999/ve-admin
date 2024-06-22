import { Monitor } from '@element-plus/icons-vue'

const moduleName = 'home'

export default [
  {
    path: '/' + moduleName,
    component: '/' + moduleName,
    name: moduleName,
    meta: {
      title: '首页',
      icon: shallowRef(Monitor),
      moduleName,
    },
  },
]
