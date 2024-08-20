import { ICON_TYPE } from '@/const'
import { processChildren } from '../utils'

const moduleName = 'components'

export default [
  {
    path: `/${moduleName}`,
    redirect: `/${moduleName}/modal`,
    name: moduleName,
    meta: {
      title: '组件',
      icon: 'component',
      iconType: ICON_TYPE.SVG,
    },
    children: processChildren(
      [
        { baseName: 'modal', title: '弹窗', meta: { showTitle: false } },
        { baseName: 'editor', title: '编辑器' },
        { baseName: 'search', title: '搜索表单' },
        { baseName: 'qrcode', title: '二维码' },
        { baseName: 'icon-select', title: '图标选择器' },
        { baseName: 'pulse', title: '脉冲圆点' },
        { baseName: 'zip', title: '导出zip' },
        { baseName: 'cropper', title: '图片裁剪' },
        { baseName: 'upload', title: '上传' },
      ],
      moduleName,
    ),
  },
]
