import { Monitor } from '@element-plus/icons-vue'

const moduleName = 'home'

export default [
  {
    path: '/' + moduleName,
    component: '/' + moduleName,
    name: moduleName,
    meta: {
      title: '首页',
      // FIXME: [Vue Warn]: Vue received a Component that was made a reactive object
      icon: shallowRef(Monitor),
      moduleName,
    },
  },
]
