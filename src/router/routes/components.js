import { ROUTE_ICON_TYPE } from '@/const/router'
import { processChildren } from '../utils'

const moduleName = 'components'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/modal`,
    name: moduleName,
    meta: {
      title: '常用组件',
      icon: 'component',
      iconType: ROUTE_ICON_TYPE.SVG,
    },
    children: processChildren(
      [
        { baseName: 'modal', title: '弹窗', meta: { showTitle: false } },
        { baseName: 'editor', title: '编辑器' },
        { baseName: 'search', title: '搜索表单' },
        { baseName: 'icon-select', title: '图标选择器' },
        { baseName: 'pulse', title: '脉冲圆点' },
        { baseName: 'signature', title: '签名板' },
        { baseName: 'zip', title: '导出zip' },
      ],
      moduleName,
    ),
  },
]
