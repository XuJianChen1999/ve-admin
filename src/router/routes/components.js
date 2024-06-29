import { processChildren } from '../utils'

const moduleName = 'components'

export default [
  {
    path: '/' + moduleName,
    redirect: `/${moduleName}/modal`,
    name: moduleName,
    meta: {
      title: '常用组件',
      icon: 'component',
      iconType: 'svg',
    },
    children: processChildren(
      [
        { baseName: 'modal', title: '弹窗' },
        { baseName: 'editor', title: '编辑器' },
        { baseName: 'icon-select', title: '图标选择器' },
      ],
      moduleName,
    ),
  },
]
